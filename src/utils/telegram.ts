import { Language, OrderRecord } from '../types';
import { formatPrice } from './format';

export interface TelegramSendResult {
  ok: boolean;
  error?: string;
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

/** Sends a newly placed order summary to the configured Telegram bot chat. */
export async function sendOrderToTelegram(
  order: OrderRecord,
  lang: Language = 'uz'
): Promise<TelegramSendResult> {
  const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN?.trim();
  const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID?.trim();

  if (!token || !chatId) {
    return { ok: false, error: 'Telegram bot token or chat ID is not configured.' };
  }

  const text = formatOrderTelegramMessage(order, lang);

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
      }
    );

    const payload = (await response.json().catch(() => null)) as
      | { ok?: boolean; description?: string }
      | null;

    if (!response.ok || !payload?.ok) {
      const desc = payload?.description ?? `HTTP ${response.status}`;
      const friendlyError =
        desc.toLowerCase().includes('chat not found')
          ? lang === 'uz'
            ? 'Botga /start bosilmagan yoki Chat ID noto‘g‘ri (@Parhyum_dokoni_bot ga /start yuboring)'
            : 'Нажмите /start в боте @Parhyum_dokoni_bot или проверьте Chat ID'
          : desc;
      return {
        ok: false,
        error: friendlyError,
      };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Network error',
    };
  }
}
