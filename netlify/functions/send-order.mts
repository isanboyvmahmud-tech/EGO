import type { Context } from '@netlify/functions';
import type { Language, OrderRecord } from '../../src/types';
import {
  formatOrderTelegramMessage,
  postTelegramBotMessage,
} from '../../src/utils/orderMessage';

interface SendOrderRequestBody {
  order?: OrderRecord;
  lang?: Language;
}

const VALID_DELIVERY_METHODS = new Set<OrderRecord['deliveryMethod']>([
  'courier',
  'regional',
  'pickup',
]);

const VALID_PAYMENT_METHODS = new Set<OrderRecord['paymentMethod']>([
  'cash',
  'payme',
  'click',
  'card',
]);

function isValidOrderRecord(value: unknown): value is OrderRecord {
  if (!value || typeof value !== 'object') return false;
  const order = value as Partial<OrderRecord>;

  if (
    typeof order.orderNumber !== 'string' ||
    !order.orderNumber.trim() ||
    typeof order.customerName !== 'string' ||
    !order.customerName.trim() ||
    typeof order.phone !== 'string' ||
    !order.phone.trim() ||
    typeof order.address !== 'string' ||
    !order.deliveryMethod ||
    !VALID_DELIVERY_METHODS.has(order.deliveryMethod) ||
    !order.paymentMethod ||
    !VALID_PAYMENT_METHODS.has(order.paymentMethod) ||
    !Array.isArray(order.items) ||
    order.items.length === 0 ||
    typeof order.giftWrap !== 'boolean' ||
    typeof order.createdAt !== 'string' ||
    typeof order.subtotal !== 'number' ||
    !Number.isFinite(order.subtotal) ||
    typeof order.discount !== 'number' ||
    !Number.isFinite(order.discount) ||
    typeof order.deliveryFee !== 'number' ||
    !Number.isFinite(order.deliveryFee) ||
    typeof order.total !== 'number' ||
    !Number.isFinite(order.total)
  ) {
    return false;
  }

  return order.items.every(
    (item) =>
      item &&
      typeof item === 'object' &&
      typeof item.name === 'string' &&
      item.name.trim().length > 0 &&
      (item.volume === 30 || item.volume === 50 || item.volume === 100) &&
      typeof item.quantity === 'number' &&
      Number.isFinite(item.quantity) &&
      item.quantity > 0 &&
      typeof item.unitPrice === 'number' &&
      Number.isFinite(item.unitPrice)
  );
}

/** Netlify serverless handler that forwards validated storefront orders to Telegram. */
export default async (req: Request, _context: Context) => {
  if (req.method !== 'POST') {
    return Response.json(
      { ok: false, error: 'Method not allowed' },
      { status: 405 }
    );
  }

  let body: SendOrderRequestBody;
  try {
    body = (await req.json()) as SendOrderRequestBody;
  } catch {
    return Response.json(
      { ok: false, error: 'Invalid JSON request body' },
      { status: 400 }
    );
  }

  if (!isValidOrderRecord(body?.order)) {
    return Response.json(
      { ok: false, error: 'Invalid order payload' },
      { status: 400 }
    );
  }

  const token = Netlify.env.get('TELEGRAM_BOT_TOKEN')?.trim();
  const chatId = Netlify.env.get('TELEGRAM_CHAT_ID')?.trim();

  if (!token || !chatId) {
    return Response.json(
      {
        ok: false,
        error:
          'Telegram bot credentials are not configured in Netlify environment variables (TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID).',
      },
      { status: 500 }
    );
  }

  const lang: Language = body.lang === 'ru' ? 'ru' : 'uz';
  const text = formatOrderTelegramMessage(body.order, lang);
  const result = await postTelegramBotMessage({ token, chatId, text, lang });

  return Response.json(result, { status: result.ok ? 200 : 502 });
};
