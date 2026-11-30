import type { Context } from '@netlify/functions';
import type { Language, OrderRecord } from '../../src/types';
import {
  formatOrderTelegramMessage,
  isValidOrderRecord,
  postTelegramBotMessage,
} from '../../src/utils/orderMessage';

interface SendOrderRequestBody {
  order?: OrderRecord;
  lang?: Language;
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
