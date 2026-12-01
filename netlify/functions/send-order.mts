import type { Config, Context } from '@netlify/functions';
import { processOrderRequest } from '../../src/utils/orderMessage';

/** Netlify serverless handler forwarding validated storefront orders to Telegram. */
export default async (req: Request, _context: Context) => {
  if (req.method !== 'POST') {
    return Response.json(
      { ok: false, error: 'Method not allowed' },
      { status: 405 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json(
      { ok: false, error: 'Invalid JSON request body' },
      { status: 400 }
    );
  }

  const res = await processOrderRequest({
    body,
    token:
      Netlify.env.get('TELEGRAM_BOT_TOKEN') ??
      Netlify.env.get('VITE_TELEGRAM_BOT_TOKEN'),
    chatId:
      Netlify.env.get('TELEGRAM_CHAT_ID') ??
      Netlify.env.get('VITE_TELEGRAM_CHAT_ID'),
    missingEnvMessage:
      'Telegram bot credentials are not configured in Netlify environment variables (TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID).',
  });

  return Response.json(res.body, { status: res.status });
};

export const config: Config = {
  path: ['/api/send-order', '/.netlify/functions/send-order'],
};
