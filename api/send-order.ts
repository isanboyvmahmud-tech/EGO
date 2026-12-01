/// <reference types="node" />
import process from 'node:process';
import { processOrderRequest } from '../src/utils/orderMessage.ts';

/** Vercel Serverless Function handling storefront order notifications at /api/send-order. */
export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: 'Invalid JSON request body' },
      { status: 400 }
    );
  }

  const res = await processOrderRequest({
    body,
    token: process.env.TELEGRAM_BOT_TOKEN ?? process.env.VITE_TELEGRAM_BOT_TOKEN,
    chatId: process.env.TELEGRAM_CHAT_ID ?? process.env.VITE_TELEGRAM_CHAT_ID,
    missingEnvMessage:
      'Telegram bot credentials are not configured in Vercel Environment Variables (TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID).',
  });

  return Response.json(res.body, { status: res.status });
}

export function GET(): Response {
  return Response.json(
    { ok: false, error: 'Method not allowed' },
    { status: 405 }
  );
}
