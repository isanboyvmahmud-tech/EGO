import type { Language, OrderRecord } from '../types/index.ts';
import { formatPrice } from './format.ts';

export interface TelegramSendResult {
  ok: boolean;
  error?: string;
}

interface TelegramResponsePayload {
  ok?: boolean;
  description?: string;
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

/** Validates incoming order payloads before formatting or forwarding to Telegram. */
export function isValidOrderRecord(value: unknown): value is OrderRecord {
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

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const DELIVERY_LABELS: Record<OrderRecord['deliveryMethod'], string> = {
  courier: 'Toshkent bo‘ylab kuryer',
  regional: 'Viloyatlarga ekspress pochta',
  pickup: 'Do‘kondan olib ketish',
};

const PAYMENT_LABELS: Record<OrderRecord['paymentMethod'], string> = {
  cash: 'Naqd (qabul qilishda)',
  payme: 'Payme',
  click: 'Click',
  card: 'Uzcard / Humo',
};

/** Formats an order record into an HTML message for Telegram Bot API. */
export function formatOrderTelegramMessage(
  order: OrderRecord,
  lang: Language = 'uz'
): string {
  const itemsText = order.items
    .map(
      (item, idx) =>
        `${idx + 1}. <b>${escapeHtml(item.name)}</b> (${item.volume} ml) × ${item.quantity} — ${formatPrice(
          item.unitPrice * item.quantity,
          lang
        )}`
    )
    .join('\n');

  const lines = [
    '🛍 <b>YANGI BUYURTMA — NAFIS PARFUM</b>',
    '━━━━━━━━━━━━━━━━━━',
    `🆔 <b>Buyurtma:</b> #${escapeHtml(order.orderNumber)}`,
    `👤 <b>Mijoz:</b> ${escapeHtml(order.customerName)}`,
    `📞 <b>Telefon:</b> ${escapeHtml(order.phone)}`,
    `🚚 <b>Yetkazib berish:</b> ${DELIVERY_LABELS[order.deliveryMethod]}`,
    `📍 <b>Manzil:</b> ${escapeHtml(order.address)}`,
    `💳 <b>To‘lov turi:</b> ${PAYMENT_LABELS[order.paymentMethod]}`,
    `🎁 <b>Sovg‘a qutisi:</b> ${order.giftWrap ? 'Ha (Bepul)' : 'Yo‘q'}`,
    '',
    '💐 <b>Buyurtma tarkibi:</b>',
    itemsText,
    '',
    `💵 <b>Mahsulotlar:</b> ${formatPrice(order.subtotal, lang)}`,
  ];

  if (order.discount > 0) {
    const promoLabel = order.promoCode ? ` (${escapeHtml(order.promoCode)})` : '';
    lines.push(`🏷 <b>Chegirma${promoLabel}:</b> −${formatPrice(order.discount, lang)}`);
  }

  lines.push(
    `🚛 <b>Yetkazib berish:</b> ${
      order.deliveryFee === 0 ? 'Bepul' : formatPrice(order.deliveryFee, lang)
    }`
  );
  lines.push(`✅ <b>JAMI TO‘LOV:</b> <b>${formatPrice(order.total, lang)}</b>`);
  lines.push(`🕒 <b>Vaqt:</b> ${escapeHtml(order.createdAt)}`);

  return lines.join('\n');
}

/** Sends a preformatted HTML message via the Telegram Bot sendMessage endpoint with retries. */
export async function postTelegramBotMessage(params: {
  token: string;
  chatId: string;
  text: string;
  lang?: Language;
  requester?: (url: string, init: RequestInit) => Promise<Response>;
}): Promise<TelegramSendResult> {
  const { token, chatId, text, lang = 'uz', requester = fetch } = params;
  const endpoint = `https://api.telegram.org/bot${token}/sendMessage`;
  const requestBody = JSON.stringify({
    chat_id: chatId,
    text,
    parse_mode: 'HTML',
    disable_web_page_preview: true,
  });

  let lastError = 'Network error';

  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);

    try {
      const response = await requester(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: requestBody,
        signal: controller.signal,
      });

      const payload = (await response.json().catch(() => null)) as TelegramResponsePayload | null;

      if (response.ok && payload?.ok) {
        return { ok: true };
      }

      const desc = payload?.description ?? `HTTP ${response.status}`;
      const friendlyError = desc.toLowerCase().includes('chat not found')
        ? lang === 'uz'
          ? 'Botga /start bosilmagan yoki Chat ID noto‘g‘ri (@Parhyum_dokoni_bot ga /start yuboring)'
          : 'Нажмите /start в боте @Parhyum_dokoni_bot или проверьте Chat ID'
        : desc;

      // Do not retry deterministic 4xx client errors from Telegram API.
      if (response.status >= 400 && response.status < 500) {
        return { ok: false, error: friendlyError };
      }

      lastError = friendlyError;
    } catch (err) {
      lastError =
        err instanceof Error
          ? err.name === 'AbortError'
            ? 'Telegram API javob bermadi (timeout)'
            : err.message
          : 'Network error';
    } finally {
      clearTimeout(timer);
    }

    if (attempt < 3) {
      await new Promise((resolve) => setTimeout(resolve, attempt * 400));
    }
  }

  return { ok: false, error: lastError };
}

/** Shared server-side handler logic for Vercel, Netlify, and Vite order endpoints. */
export async function processOrderRequest(params: {
  body: unknown;
  token: string | undefined;
  chatId: string | undefined;
  missingEnvMessage: string;
  requester?: (url: string, init: RequestInit) => Promise<Response>;
}): Promise<{ status: number; body: TelegramSendResult }> {
  const payload =
    params.body && typeof params.body === 'object'
      ? (params.body as { order?: unknown; lang?: Language })
      : null;

  if (!isValidOrderRecord(payload?.order)) {
    return { status: 400, body: { ok: false, error: 'Invalid order payload' } };
  }

  const token = params.token?.trim();
  const chatId = params.chatId?.trim();
  if (!token || !chatId) {
    return { status: 500, body: { ok: false, error: params.missingEnvMessage } };
  }

  const lang: Language = payload.lang === 'ru' ? 'ru' : 'uz';
  const text = formatOrderTelegramMessage(payload.order, lang);
  const result = await postTelegramBotMessage({
    token,
    chatId,
    text,
    lang,
    requester: params.requester,
  });

  return { status: result.ok ? 200 : 502, body: result };
}
