import { Language, OrderRecord } from '../types';
import {
  formatOrderTelegramMessage,
  postTelegramBotMessage,
  type TelegramSendResult,
} from './orderMessage';

export { formatOrderTelegramMessage, type TelegramSendResult };

/**
 * Sends an order summary via /api/send-order (Vercel, Netlify, and local Vite dev),
 * falling back to local Vite env vars only on static hosts without a backend endpoint.
 */
export async function sendOrderToTelegram(
  order: OrderRecord,
  lang: Language = 'uz'
): Promise<TelegramSendResult> {
  const localToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN?.trim();
  const localChatId = import.meta.env.VITE_TELEGRAM_CHAT_ID?.trim();
  let endpointMissing = false;
  let lastError = 'Network error';

  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const response = await fetch('/api/send-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order, lang }),
      });

      const contentType = response.headers.get('content-type') ?? '';
      const isJson = contentType.includes('application/json');

      if (!isJson && (response.status === 404 || response.status === 405 || response.ok)) {
        endpointMissing = true;
        break;
      }

      const payload = (await response.json().catch(() => null)) as TelegramSendResult | null;

      if (response.ok && payload?.ok) {
        return { ok: true };
      }

      lastError = payload?.error ?? `HTTP ${response.status}`;
      if (response.status >= 400 && response.status < 500) {
        return { ok: false, error: lastError };
      }
    } catch (err) {
      lastError = err instanceof Error ? err.message : 'Network error';
    }

    if (attempt < 2) {
      await new Promise((resolve) => setTimeout(resolve, 350));
    }
  }

  if (endpointMissing) {
    if (localToken && localChatId) {
      return postTelegramBotMessage({
        token: localToken,
        chatId: localChatId,
        text: formatOrderTelegramMessage(order, lang),
        lang,
      });
    }

    return {
      ok: false,
      error:
        lang === 'uz'
          ? 'Server API (/api/send-order) topilmadi yoki Environment Variables sozlanmagan.'
          : 'Серверный API (/api/send-order) не найден или не настроены Environment Variables.',
    };
  }

  return { ok: false, error: lastError };
}
