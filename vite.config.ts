import os from 'os';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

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

export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_LAN_IP': JSON.stringify(getLanIp()),
  },
});
