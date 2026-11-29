import type { Config, Context } from '@netlify/edge-functions';
import type { PerfumeProduct } from '../../src/types/index.ts';
import {
  CATEGORIES,
  FREE_DELIVERY_THRESHOLD,
  PERFUMES,
} from '../../src/data/perfumes.ts';

function jsonResponse(body: unknown, status = 200): Response {
  return Response.json(body, {
    status,
    headers: {
      'cache-control': 'no-store',
    },
  });
}

function matchesSearchQuery(product: PerfumeProduct, query: string): boolean {
  const haystack = [
    product.name.uz,
    product.name.ru,
    product.brand,
    product.shortDesc.uz,
    product.shortDesc.ru,
  ]
    .join(' ')
    .toLowerCase();
  return haystack.includes(query);
}

function parsePositiveLimit(raw: string | null): number | null {
  if (!raw) return null;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return Math.min(parsed, 100);
}

/** Netlify Edge Function serving the NAFIS PARFUM catalog as a low-latency JSON API. */
export default async (request: Request, context: Context): Promise<Response> => {
  if (request.method !== 'GET') {
    return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
  }

  const slug = context.params.slug?.trim();
  if (slug) {
    const perfume = PERFUMES.find(
      (item) => item.slug === slug || item.id === slug
    );
    if (!perfume) {
      return jsonResponse({ ok: false, error: 'Perfume not found' }, 404);
    }

    return jsonResponse({
      ok: true,
      store: 'NAFIS PARFUM',
      currency: 'UZS',
      freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
      perfume,
    });
  }

  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category')?.trim();
  const gender = searchParams.get('gender')?.trim();
  const top8Only = searchParams.get('top8') === 'true';
  const query = searchParams.get('q')?.trim().toLowerCase() ?? '';
  const limit = parsePositiveLimit(searchParams.get('limit'));

  const filtered = PERFUMES.filter((product) => {
    if (
      category &&
      product.category !== category &&
      !product.tags.includes(category as PerfumeProduct['category'])
    ) {
      return false;
    }
    if (gender && product.gender !== gender) {
      return false;
    }
    if (top8Only && !product.isTop8) {
      return false;
    }
    if (query && !matchesSearchQuery(product, query)) {
      return false;
    }
    return true;
  });

  const perfumes = limit ? filtered.slice(0, limit) : filtered;

  return jsonResponse({
    ok: true,
    store: 'NAFIS PARFUM',
    currency: 'UZS',
    freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
    total: filtered.length,
    count: perfumes.length,
    visitor: {
      country: context.geo?.country?.code ?? null,
      countryName: context.geo?.country?.name ?? null,
      city: context.geo?.city ?? null,
      timezone: context.geo?.timezone ?? null,
    },
    categories: CATEGORIES,
    perfumes,
  });
};

export const config: Config = {
  path: ['/api/perfumes', '/api/perfumes/:slug'],
};
