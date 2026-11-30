import type { Language, LocalizedText, VolumeMl } from '../types/index.ts';

export function formatPrice(amount: number, lang: Language): string {
  const formatted = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${formatted} ${lang === 'uz' ? 'so‘m' : 'сум'}`;
}

export function getVolumePrice(basePrice50ml: number, volume: VolumeMl): number {
  if (volume === 30) {
    return Math.round((basePrice50ml * 0.72) / 1000) * 1000;
  }
  if (volume === 100) {
    return Math.round((basePrice50ml * 1.48) / 1000) * 1000;
  }
  return basePrice50ml;
}

export function tText(text: LocalizedText, lang: Language): string {
  return text[lang];
}
