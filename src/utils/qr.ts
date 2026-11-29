import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

/** Resolves a phone-reachable site URL, replacing localhost with the host LAN IP when available. */
export function getMobileAccessUrl(pathSuffix = ''): string {
  if (typeof window === 'undefined') return '';
  const { protocol, hostname, port } = window.location;
  const isLocal = hostname === 'localhost' || hostname === '127.0.0.1';
  const lanIp = (import.meta.env.VITE_LAN_IP ?? '').trim();
  const targetHost = isLocal && lanIp ? lanIp : hostname;
  const portPart = port ? `:${port}` : '';
  const normalizedPath = pathSuffix.startsWith('/') ? pathSuffix : `/${pathSuffix}`;
  return `${protocol}//${targetHost}${portPart}${normalizedPath === '/' ? '/' : normalizedPath}`;
}

export function isLocalNetworkUrl(url: string): boolean {
  try {
    const { hostname } = new URL(url);
    return (
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname.startsWith('192.168.') ||
      hostname.startsWith('10.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(hostname)
    );
  } catch {
    return false;
  }
}

export function useQrCodeDataUrl(text: string, width = 240): string {
  const [dataUrl, setDataUrl] = useState('');

  useEffect(() => {
    let active = true;
    if (!text.trim()) {
      setDataUrl('');
      return;
    }

    QRCode.toDataURL(text.trim(), {
      width,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#1c1612',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (active) setDataUrl(url);
      })
      .catch(() => {
        if (active) setDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [text, width]);

  return dataUrl;
}
