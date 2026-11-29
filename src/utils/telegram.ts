import { Language, OrderRecord } from '../types';
import {
  formatOrderTelegramMessage,
  postTelegramBotMessage,
  type TelegramSendResult,
} from './orderMessage';

export { formatOrderTelegramMessage, type TelegramSendResult };

/**
 * Sends an order summary to Telegram via the Netlify serverless endpoint in production,
 * or directly using local Vite dev environment variables when running outside Netlify.
 */
export async function sendOrderToTelegram(
  order: OrderRecord,
  lang: Language = 'uz'
): Promise<TelegramSendResult> {
  const localToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN?.trim();
  const localChatId = import.meta.env.VITE_TELEGRAM_CHAT_ID?.trim();

  if (localToken && localChatId) {
    return postTelegramBotMessage({
      token: localToken,
      chatId: localChatId,
      text: formatOrderTelegramMessage(order, lang),
      lang,
    });
  }

  try {
    const response = await fetch('/.netlify/functions/send-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ order, lang }),
    });

    const payload = (await response.json().catch(() => null)) as TelegramSendResult | null;

    if (!response.ok || !payload?.ok) {
      return {
        ok: false,
        error: payload?.error ?? `HTTP ${response.status}`,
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
