import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Gift,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FREE_DELIVERY_THRESHOLD, PERFUMES } from '../data/perfumes';
import { OrderRecord } from '../types';
import { formatPrice, getVolumePrice } from '../utils/format';
import { sendOrderToTelegram } from '../utils/telegram';

export const CartPage: React.FC = () => {
  const {
    lang,
    t,
    cart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    showToast,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState(false);
  const [giftWrap, setGiftWrap] = useState(true);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<
    'courier' | 'regional' | 'pickup'
  >('courier');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<
    'cash' | 'payme' | 'click' | 'card'
  >('payme');
  const [validationError, setValidationError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);

  const detailedItems = useMemo(() => {
    return cart
      .map((item) => {
        const product = PERFUMES.find((p) => p.id === item.productId);
        if (!product) return null;
        const unitPrice = getVolumePrice(product.basePrice50ml, item.volume);
        return {
          ...item,
          product,
          unitPrice,
          lineTotal: unitPrice * item.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [cart]);

  const subtotal = useMemo(
    () => detailedItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [detailedItems]
  );

  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);

  const freeDeliveryUnlocked = discountedSubtotal >= FREE_DELIVERY_THRESHOLD;

  const deliveryFee = useMemo(() => {
    if (deliveryMethod === 'pickup' || freeDeliveryUnlocked || subtotal === 0) {
      return 0;
    }
    return deliveryMethod === 'courier' ? 35000 : 45000;
  }, [deliveryMethod, freeDeliveryUnlocked, subtotal]);

  const total = discountedSubtotal + deliveryFee;

  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - discountedSubtotal);
  const progressPct = Math.min(
    100,
    Math.round((discountedSubtotal / FREE_DELIVERY_THRESHOLD) * 100)
  );

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === 'MAHMUD') {
      setPromoApplied(true);
      setPromoError(false);
      showToast(t.cartPage.promoApplied);
    } else {
      setPromoApplied(false);
      setPromoError(true);
    }
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const needsAddress = deliveryMethod !== 'pickup';
    if (!fullName.trim() || !phone.trim() || (needsAddress && !address.trim())) {
      setValidationError(true);
      return;
    }
    setValidationError(false);
    setIsSubmitting(true);

    const orderNum = `NF-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: OrderRecord = {
      orderNumber: orderNum,
      createdAt: new Date().toLocaleString(),
      customerName: fullName.trim(),
      phone: phone.trim(),
      deliveryMethod,
      address:
        deliveryMethod === 'pickup'
          ? 'Toshkent, Amir Temur 88 (Butik)'
          : address.trim(),
      paymentMethod,
      giftWrap,
      promoCode: promoApplied ? 'Mahmud' : undefined,
      subtotal,
      discount,
      deliveryFee,
      total,
      items: detailedItems.map((i) => ({
        name: i.product.name[lang],
        brand: i.product.brand,
        volume: i.volume,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
      })),
    };

    const tgResult = await sendOrderToTelegram(record, lang);
    if (!tgResult.ok) {
      console.warn('Telegram order notification failed:', tgResult.error);
    }

    setCompletedOrder({
      ...record,
      telegramSent: tgResult.ok,
      telegramError: tgResult.error,
    });
    setIsSubmitting(false);
    clearCart();
    showToast(t.cartPage.orderSuccessTitle);
  };

  if (completedOrder) {
    return (
      <div>
        <section className="page-banner">
          <div className="container">
            <span className="eyebrow">{t.cartPage.eyebrow}</span>
            <h1 className="page-title">{t.cartPage.orderSuccessTitle}</h1>
          </div>
        </section>

        <section className="section-block">
          <div className="container" style={{ maxWidth: 760 }}>
            <div className="panel-card" style={{ textAlign: 'center', padding: 36 }}>
              <div
                className="empty-icon-wrap"
                style={{ background: 'var(--success-soft)', color: 'var(--success)' }}
              >
                <CheckCircle2 size={34} />
              </div>

              <h2 className="section-title" style={{ fontSize: '2rem' }}>
                {t.cartPage.orderSuccessTitle}
              </h2>
              <p className="section-subtitle" style={{ marginInline: 'auto', marginBottom: 22 }}>
                {t.cartPage.orderSuccessSubtitle}
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: 10,
                  marginBottom: 26,
                }}
              >
                <div
                  style={{
                    display: 'inline-block',
                    padding: '10px 20px',
                    borderRadius: 999,
                    background: 'var(--accent-soft)',
                    color: 'var(--accent)',
                    fontWeight: 700,
                  }}
                >
                  {t.cartPage.orderNumberLabel}: #{completedOrder.orderNumber}
                </div>

                {completedOrder.telegramSent !== undefined && (
                  <div
                    style={{
                      display: 'inline-block',
                      padding: '10px 18px',
                      borderRadius: 999,
                      background: completedOrder.telegramSent
                        ? 'var(--success-soft)'
                        : 'var(--danger-soft)',
                      color: completedOrder.telegramSent
                        ? 'var(--success)'
                        : 'var(--danger)',
                      fontWeight: 600,
                      fontSize: '0.86rem',
                    }}
                  >
                    {completedOrder.telegramSent
                      ? t.cartPage.telegramSentBadge
                      : `${t.cartPage.telegramFailedBadge}${
                          completedOrder.telegramError
                            ? ` (${completedOrder.telegramError})`
                            : ''
                        }`}
                  </div>
                )}
              </div>

              <div
                style={{
                  textAlign: 'left',
                  background: 'var(--bg-surface)',
                  borderRadius: 14,
                  padding: 20,
                  marginBottom: 26,
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ marginBottom: 10, fontSize: '0.9rem' }}>
                  <strong>{t.cartPage.fullName}:</strong> {completedOrder.customerName} (
                  {completedOrder.phone})
                </div>
                <div style={{ marginBottom: 14, fontSize: '0.9rem' }}>
                  <strong>{t.cartPage.address}:</strong> {completedOrder.address}
                </div>
                {completedOrder.items.map((it, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.88rem',
                      padding: '6px 0',
                      borderTop: '1px solid var(--border-subtle)',
                    }}
                  >
                    <span>
                      {it.name} ({it.volume} ml) × {it.quantity}
                    </span>
                    <strong>{formatPrice(it.unitPrice * it.quantity, lang)}</strong>
                  </div>
                ))}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: 12,
                    paddingTop: 12,
                    borderTop: '1px solid var(--border-strong)',
                    fontSize: '1.08rem',
                    fontWeight: 700,
                  }}
                >
                  <span>{t.cartPage.total}:</span>
                  <span style={{ color: 'var(--accent)' }}>
                    {formatPrice(completedOrder.total, lang)}
                  </span>
                </div>
              </div>

              <Link to="/products" className="btn btn-primary btn-lg">
                <span>{t.cartPage.continueShopping}</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <section className="page-banner">
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <div>
            <span className="eyebrow">{t.cartPage.eyebrow}</span>
            <h1 className="page-title">{t.cartPage.title}</h1>
            <p className="section-subtitle">{t.cartPage.subtitle}</p>
          </div>

          {detailedItems.length > 0 && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={clearCart}
            >
              <Trash2 size={15} />
              <span>{t.cartPage.clearCart}</span>
            </button>
          )}
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          {detailedItems.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon-wrap">
                <ShoppingBag size={28} />
              </div>
              <h2 className="section-title" style={{ fontSize: '1.85rem' }}>
                {t.cartPage.emptyTitle}
              </h2>
              <p
                className="section-subtitle"
                style={{ marginInline: 'auto', marginBottom: 24 }}
              >
                {t.cartPage.emptyDesc}
              </p>
              <Link to="/products" className="btn btn-primary btn-lg">
                <span>{t.cartPage.browseProducts}</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              {/* Left Column: Cart Items + Promo + Checkout Form */}
              <div>
                {/* Free delivery progress */}
                <div className="panel-card" style={{ marginBottom: 18, padding: 18 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      fontSize: '0.88rem',
                      fontWeight: 600,
                    }}
                  >
                    <Truck size={18} color="var(--accent)" />
                    <span>
                      {freeDeliveryUnlocked
                        ? t.cartPage.freeDeliveryUnlocked
                        : t.cartPage.freeDeliveryRemaining.replace(
                            '{amount}',
                            Math.round(remainingForFree)
                              .toString()
                              .replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
                          )}
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                {/* Items List */}
                {detailedItems.map((item) => (
                  <div
                    key={`${item.productId}-${item.volume}`}
                    className="cart-item-card"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name[lang]}
                      className="cart-item-img"
                    />

                    <div>
                      <div className="product-brand" style={{ marginBottom: 4 }}>
                        {item.product.brand}
                      </div>
                      <h3
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.3rem',
                          margin: '0 0 4px',
                        }}
                      >
                        {item.product.name[lang]}
                      </h3>
                      <div
                        style={{
                          fontSize: '0.83rem',
                          color: 'var(--text-secondary)',
                          marginBottom: 10,
                        }}
                      >
                        {t.product.volume}: <strong>{item.volume} ml</strong> •{' '}
                        {formatPrice(item.unitPrice, lang)}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div className="qty-control">
                          <button
                            type="button"
                            className="qty-btn"
                            aria-label="Decrease quantity"
                            onClick={() =>
                              updateCartQuantity(
                                item.productId,
                                item.volume,
                                item.quantity - 1
                              )
                            }
                          >
                            −
                          </button>
                          <span style={{ fontWeight: 700, minWidth: 18, textAlign: 'center' }}>
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            className="qty-btn"
                            aria-label="Increase quantity"
                            onClick={() =>
                              updateCartQuantity(
                                item.productId,
                                item.volume,
                                item.quantity + 1
                              )
                            }
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          className="search-clear-btn"
                          style={{ color: 'var(--danger)' }}
                          aria-label={t.wishlistPage.remove}
                          onClick={() =>
                            removeFromCart(item.productId, item.volume)
                          }
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </div>

                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: '1.05rem',
                        color: 'var(--text-primary)',
                        justifySelf: 'end',
                      }}
                    >
                      {formatPrice(item.lineTotal, lang)}
                    </div>
                  </div>
                ))}

                {/* Checkout Customer Details Form */}
                <form
                  id="checkout-form"
                  onSubmit={handleCheckoutSubmit}
                  className="panel-card"
                  style={{ marginTop: 22 }}
                >
                  <h2
                    className="section-title"
                    style={{ fontSize: '1.7rem', marginBottom: 18 }}
                  >
                    {t.cartPage.checkoutTitle}
                  </h2>

                  <div className="form-grid">
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                        gap: 14,
                      }}
                    >
                      <div className="form-field">
                        <label htmlFor="checkout-name">{t.cartPage.fullName}</label>
                        <input
                          id="checkout-name"
                          type="text"
                          className="form-input"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={t.cartPage.fullNamePlaceholder}
                        />
                      </div>

                      <div className="form-field">
                        <label htmlFor="checkout-phone">{t.cartPage.phone}</label>
                        <input
                          id="checkout-phone"
                          type="tel"
                          className="form-input"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={t.cartPage.phonePlaceholder}
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label>{t.cartPage.deliveryMethod}</label>
                      <div className="form-grid" style={{ gap: 10 }}>
                        {(['courier', 'regional', 'pickup'] as const).map((method) => (
                          <label
                            key={method}
                            className={`delivery-option-card ${
                              deliveryMethod === method ? 'selected' : ''
                            }`}
                          >
                            <input
                              type="radio"
                              name="deliveryMethod"
                              checked={deliveryMethod === method}
                              onChange={() => setDeliveryMethod(method)}
                            />
                            <div>
                              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                                {t.cartPage.deliveryOptions[method]}
                              </div>
                              <div
                                style={{
                                  fontSize: '0.8rem',
                                  color: 'var(--text-secondary)',
                                }}
                              >
                                {t.cartPage.deliveryOptions[`${method}Sub`]}
                              </div>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    {deliveryMethod !== 'pickup' && (
                      <div className="form-field">
                        <label htmlFor="checkout-address">{t.cartPage.address}</label>
                        <input
                          id="checkout-address"
                          type="text"
                          className="form-input"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder={t.cartPage.addressPlaceholder}
                        />
                      </div>
                    )}

                    <div className="form-field">
                      <label>{t.cartPage.paymentMethod}</label>
                      <div className="payment-chips">
                        {(['payme', 'click', 'card', 'cash'] as const).map((pm) => (
                          <button
                            key={pm}
                            type="button"
                            className={`payment-chip ${
                              paymentMethod === pm ? 'selected' : ''
                            }`}
                            onClick={() => setPaymentMethod(pm)}
                          >
                            {t.cartPage.paymentOptions[pm]}
                          </button>
                        ))}
                      </div>
                    </div>

                    {validationError && (
                      <div
                        style={{
                          padding: '10px 14px',
                          borderRadius: 8,
                          background: 'var(--danger-soft)',
                          color: 'var(--danger)',
                          fontSize: '0.86rem',
                          fontWeight: 600,
                        }}
                      >
                        {t.cartPage.validationError}
                      </div>
                    )}
                  </div>
                </form>
              </div>

              {/* Right Column: Order Summary */}
              <aside className="panel-card" style={{ position: 'sticky', top: 96 }}>
                <h2
                  className="section-title"
                  style={{ fontSize: '1.65rem', marginBottom: 16 }}
                >
                  {t.cartPage.summaryTitle}
                </h2>

                {/* Promo Form */}
                <form
                  onSubmit={handleApplyPromo}
                  style={{ display: 'flex', gap: 8, marginBottom: 8 }}
                >
                  <input
                    type="text"
                    className="form-input"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder={t.cartPage.promoPlaceholder}
                  />
                  <button type="submit" className="btn btn-outline btn-sm">
                    {t.cartPage.promoApply}
                  </button>
                </form>

                {promoApplied && (
                  <div
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--success)',
                      fontWeight: 600,
                      marginBottom: 12,
                    }}
                  >
                    {t.cartPage.promoApplied}
                  </div>
                )}
                {promoError && (
                  <div
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--danger)',
                      fontWeight: 600,
                      marginBottom: 12,
                    }}
                  >
                    {t.cartPage.promoInvalid}
                  </div>
                )}
                {!promoApplied && !promoError && (
                  <div
                    style={{
                      fontSize: '0.77rem',
                      color: 'var(--text-muted)',
                      marginBottom: 14,
                    }}
                  >
                    {t.cartPage.promoHint}
                  </div>
                )}

                {/* Gift wrap */}
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    padding: '12px 14px',
                    borderRadius: 10,
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                    marginBottom: 18,
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <input
                      type="checkbox"
                      checked={giftWrap}
                      onChange={(e) => setGiftWrap(e.target.checked)}
                    />
                    <Gift size={16} color="var(--accent)" />
                    <span>{t.cartPage.giftWrapLabel}</span>
                  </span>
                  <strong style={{ color: 'var(--success)' }}>
                    {t.cartPage.giftWrapPrice}
                  </strong>
                </label>

                <div
                  style={{
                    display: 'grid',
                    gap: 10,
                    fontSize: '0.92rem',
                    paddingBottom: 16,
                    borderBottom: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>
                      {t.cartPage.subtotal}
                    </span>
                    <strong>{formatPrice(subtotal, lang)}</strong>
                  </div>

                  {discount > 0 && (
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        color: 'var(--success)',
                      }}
                    >
                      <span>{t.cartPage.discount}</span>
                      <strong>−{formatPrice(discount, lang)}</strong>
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>
                      {t.cartPage.deliveryFee}
                    </span>
                    <strong style={{ color: deliveryFee === 0 ? 'var(--success)' : undefined }}>
                      {deliveryFee === 0
                        ? t.cartPage.freeLabel
                        : formatPrice(deliveryFee, lang)}
                    </strong>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    padding: '16px 0 20px',
                    fontSize: '1.15rem',
                    fontWeight: 700,
                  }}
                >
                  <span>{t.cartPage.total}</span>
                  <span style={{ color: 'var(--accent)', fontSize: '1.3rem' }}>
                    {formatPrice(total, lang)}
                  </span>
                </div>

                <button
                  type="submit"
                  form="checkout-form"
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%', opacity: isSubmitting ? 0.75 : 1 }}
                  disabled={isSubmitting}
                >
                  <span>
                    {isSubmitting ? t.cartPage.placingOrder : t.cartPage.placeOrder}
                  </span>
                  <ArrowRight size={18} />
                </button>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
