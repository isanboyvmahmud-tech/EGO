import dns from 'dns';
import https from 'https';
import os from 'os';
import type { IncomingMessage, ServerResponse } from 'http';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import {
  formatOrderTelegramMessage,
  isValidOrderRecord,
  postTelegramBotMessage,
} from './src/utils/orderMessage.ts';

function getLanIp(): string {
  // Never bake CI or Netlify build container IPs into production client bundles.
  if (process.env.NETLIFY === 'true' || process.env.CI === 'true') {
    return '';
  }

  const nets = os.networkInterfaces();
  const candidates: string[] = [];

  for (const [name, addrs] of Object.entries(nets)) {
    const lower = name.toLowerCase();
    if (
      lower.includes('vethernet') ||
      lower.includes('virtual') ||
      lower.includes('wsl') ||
      lower.includes('docker') ||
      lower.includes('vmware')
    ) {
      continue;
    }
    for (const addr of addrs ?? []) {
      if (addr.family === 'IPv4' && !addr.internal) {
        candidates.push(addr.address);
      }
    }
  }

  return (
    candidates.find((ip) => ip.startsWith('192.168.')) ??
    candidates.find((ip) => ip.startsWith('10.')) ??
    candidates[0] ??
    ''
  );
}

/** Node IPv4 HTTPS requester avoiding Windows/undici IPv6 timeout issues. */
function nodeIpv4Requester(url: string, init: RequestInit): Promise<Response> {
  return new Promise((resolve, reject) => {
    const req = https.request(
      url,
      {
        method: init.method ?? 'POST',
        family: 4,
        headers: {
          'Content-Type': 'application/json',
        },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on('data', (chunk: Buffer) => chunks.push(chunk));
        res.on('end', () => {
          resolve(
            new Response(Buffer.concat(chunks), {
              status: res.statusCode ?? 502,
              headers: {
                'content-type': res.headers['content-type'] ?? 'application/json',
              },
            })
          );
        });
      }
    );

    const onAbort = () => {
      const abortErr = new Error('The operation was aborted');
      abortErr.name = 'AbortError';
      req.destroy(abortErr);
    };

    if (init.signal) {
      if (init.signal.aborted) {
        onAbort();
        return;
      }
      init.signal.addEventListener('abort', onAbort, { once: true });
    }

    req.on('error', (err) => {
      init.signal?.removeEventListener('abort', onAbort);
      reject(err);
    });

    req.on('close', () => {
      init.signal?.removeEventListener('abort', onAbort);
    });

    if (typeof init.body === 'string') {
      req.write(init.body);
    }
    req.end();
  });
}

function readJsonBody(req: IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let size = 0;
    req.on('data', (chunk: Buffer) => {
      size += chunk.length;
      if (size > 65536) {
        req.destroy();
        reject(new Error('Request body too large'));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(new Error('Invalid JSON request body'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, status: number, body: unknown): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

function telegramDevMiddlewarePlugin(): Plugin {
  return {
    name: 'telegram-dev-endpoint',
    configureServer(server) {
      dns.setDefaultResultOrder('ipv4first');

      server.middlewares.use(async (req, res, next) => {
        const pathname = req.url?.split('?')[0];
        if (pathname !== '/.netlify/functions/send-order') {
          next();
          return;
        }

        if (req.method !== 'POST') {
          sendJson(res, 405, { ok: false, error: 'Method not allowed' });
          return;
        }

        let body: { order?: unknown; lang?: 'uz' | 'ru' };
        try {
          body = (await readJsonBody(req)) as { order?: unknown; lang?: 'uz' | 'ru' };
        } catch (err) {
          sendJson(res, 400, {
            ok: false,
            error: err instanceof Error ? err.message : 'Invalid request body',
          });
          return;
        }

        if (!isValidOrderRecord(body?.order)) {
          sendJson(res, 400, { ok: false, error: 'Invalid order payload' });
          return;
        }

        const env = loadEnv(server.config.mode, process.cwd(), '');
        const token = (env.TELEGRAM_BOT_TOKEN ?? env.VITE_TELEGRAM_BOT_TOKEN)?.trim();
        const chatId = (env.TELEGRAM_CHAT_ID ?? env.VITE_TELEGRAM_CHAT_ID)?.trim();

        if (!token || !chatId) {
          sendJson(res, 500, {
            ok: false,
            error: 'Telegram bot token or chat ID is missing in local .env',
          });
          return;
        }

        const lang = body.lang === 'ru' ? 'ru' : 'uz';
        const text = formatOrderTelegramMessage(body.order, lang);
        const result = await postTelegramBotMessage({
          token,
          chatId,
          text,
          lang,
          requester: nodeIpv4Requester,
        });

        sendJson(res, result.ok ? 200 : 502, result);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), telegramDevMiddlewarePlugin()],
  server: {
    host: true,
    port: 5173,
  },
  define: {
    'import.meta.env.VITE_LAN_IP': JSON.stringify(getLanIp()),
  },
});
