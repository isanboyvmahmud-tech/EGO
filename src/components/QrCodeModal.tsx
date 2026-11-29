import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Check, Copy, Smartphone, Wifi, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  getMobileAccessUrl,
  isLocalNetworkUrl,
  useQrCodeDataUrl,
} from '../utils/qr';

export const QrCodeModal: React.FC = () => {
  const { isQrOpen, setQrOpen, t, showToast } = useStore();
  const location = useLocation();

  const [scope, setScope] = useState<'current' | 'home'>('home');
  const [customUrl, setCustomUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const computedUrl = getMobileAccessUrl(
    scope === 'current' ? `${location.pathname}${location.search}` : '/'
  );

  useEffect(() => {
    if (isQrOpen) {
      setCustomUrl(computedUrl);
      setCopied(false);
    }
  }, [isQrOpen, computedUrl]);

  useEffect(() => {
    if (!isQrOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQrOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isQrOpen, setQrOpen]);

  const activeUrl = customUrl.trim() || computedUrl;
  const qrDataUrl = useQrCodeDataUrl(activeUrl, 260);
  const showWifiHint = isLocalNetworkUrl(activeUrl);

  if (!isQrOpen) return null;

  const handleCopy = async () => {
    if (!activeUrl) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(activeUrl);
      } else {
        const input = document.getElementById('qr-url-input') as HTMLInputElement | null;
        input?.select();
        document.execCommand('copy');
      }
      setCopied(true);
      showToast(t.qr.copiedToast);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.getElementById('qr-url-input') as HTMLInputElement | null;
      input?.select();
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={() => setQrOpen(false)}
    >
      <div
        className="modal-dialog qr-modal-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-btn"
          aria-label="Close"
          onClick={() => setQrOpen(false)}
        >
          <X size={18} />
        </button>

        <div className="qr-modal-content">
          <div className="qr-modal-badge">
            <Smartphone size={16} />
            <span>{t.brand.name}</span>
          </div>

          <h2 id="qr-modal-title" className="section-title qr-modal-title">
            {t.qr.title}
          </h2>
          <p className="qr-modal-subtitle">{t.qr.subtitle}</p>

          <div className="qr-scope-pills" role="group" aria-label={t.qr.urlLabel}>
            <button
              type="button"
              className={`filter-pill ${scope === 'home' ? 'active' : ''}`}
              onClick={() => setScope('home')}
            >
              {t.qr.homePage}
            </button>
            <button
              type="button"
              className={`filter-pill ${scope === 'current' ? 'active' : ''}`}
              onClick={() => setScope('current')}
            >
              {t.qr.currentPage}
            </button>
          </div>

          <div className="qr-code-frame">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={t.qr.title}
                width={220}
                height={220}
                className="qr-code-img"
              />
            ) : null}
          </div>

          <div className="qr-url-row">
            <label htmlFor="qr-url-input" className="qr-url-label">
              {t.qr.urlLabel}
            </label>
            <div className="qr-url-input-group">
              <input
                id="qr-url-input"
                type="text"
                className="form-input"
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
              />
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleCopy}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{t.qr.copyBtn}</span>
              </button>
            </div>
          </div>

          {showWifiHint && (
            <div className="qr-wifi-hint">
              <Wifi size={15} />
              <span>{t.qr.wifiHint}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
