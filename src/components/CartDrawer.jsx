import './CartDrawer.css';

const MILESTONES = [
  { threshold: 0,    label: 'Flat 25% OFF on ₹699+',  icon: '🎁', unlockAt: 699  },
  { threshold: 699,  label: 'Flat 40% OFF on ₹1199+', icon: '🎁', unlockAt: 1199 },
];

function ProgressBar({ subtotal }) {
  const maxGoal = 1199;
  const pct = Math.min((subtotal / maxGoal) * 100, 100);
  const milestone1 = subtotal >= 699;
  const milestone2 = subtotal >= 1199;

  const remaining699  = Math.max(699  - subtotal, 0);
  const remaining1199 = Math.max(1199 - subtotal, 0);

  const message = milestone2
    ? '🎉 You unlocked Flat 40% OFF!'
    : milestone1
    ? `Add ₹${remaining1199} more to get Flat 40% OFF on your order`
    : `Buy Products Worth ₹699 or more to get Flat 25% OFF on your order`;

  return (
    <div className="cart-progress">
      <p className="cart-progress__msg" dangerouslySetInnerHTML={{
        __html: message
          .replace('₹699', '<strong>₹699</strong>')
          .replace('Flat 25% OFF', '<strong>Flat 25% OFF</strong>')
          .replace('Flat 40% OFF', '<strong>Flat 40% OFF</strong>')
          .replace('₹1199', '<strong>₹1199</strong>')
      }} />
      <div className="cart-progress__track">
        <div className="cart-progress__fill" style={{ width: `${pct}%` }} />
        {/* Milestone 1 — ₹699 */}
        <div className={`cart-progress__milestone ${milestone1 ? 'cart-progress__milestone--active' : ''}`}
          style={{ left: `${(699 / maxGoal) * 100}%` }}>
          <div className="cart-progress__gift-wrap">
            <span className="cart-progress__gift">{milestone1 ? '🎁' : '🎁'}</span>
          </div>
          <span className="cart-progress__milestone-label">Flat 25% OFF on ₹699+</span>
        </div>
        {/* Milestone 2 — ₹1199 */}
        <div className={`cart-progress__milestone cart-progress__milestone--right ${milestone2 ? 'cart-progress__milestone--active' : ''}`}
          style={{ left: '100%' }}>
          <div className="cart-progress__gift-wrap">
            <span className="cart-progress__gift">🎁</span>
          </div>
          <span className="cart-progress__milestone-label">Flat 40% OFF on ₹1199+</span>
        </div>
      </div>
    </div>
  );
}

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQty, onRemove, setActivePage }) {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = subtotal >= 1199 ? 0.40 : subtotal >= 699 ? 0.25 : 0;
  const discountAmt = Math.round(subtotal * discount);
  const total = subtotal - discountAmt;

  return (
    <>
      {/* Dimmed overlay */}
      <div className={`cart-overlay ${isOpen ? 'cart-overlay--visible' : ''}`} onClick={onClose} />

      {/* Drawer */}
      <div className={`cart-drawer ${isOpen ? 'cart-drawer--open' : ''}`} role="dialog" aria-label="Shopping Cart">
        {/* Header */}
        <div className="cart-drawer__header">
          <div className="cart-drawer__header-left">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            <span className="cart-drawer__title">Cart</span>
          </div>
          <button className="cart-drawer__close" onClick={onClose} aria-label="Close cart">✕</button>
        </div>

        {/* Progress */}
        <ProgressBar subtotal={subtotal} />

        {/* Body */}
        <div className="cart-drawer__body">
          {cartItems.length === 0 ? (
            <div className="cart-drawer__empty">
              <div className="cart-drawer__empty-icon">🛒</div>
              <p className="cart-drawer__empty-text">Your cart is empty</p>
              <button className="cart-drawer__start-btn" onClick={() => { onClose(); setActivePage('best-sellers'); }}>
                START SHOPPING
              </button>
            </div>
          ) : (
            <ul className="cart-drawer__items">
              {cartItems.map((item) => (
                <li key={item.id} className="cart-item">
                  <div className="cart-item__img" style={{ background: item.bg }}>
                    {item.img
                      ? <img src={item.img} alt={item.name} className="cart-item__img-photo" />
                      : <span className="cart-item__emoji">{item.emoji}</span>
                    }
                  </div>
                  <div className="cart-item__info">
                    <p className="cart-item__name">{item.name}</p>
                    <p className="cart-item__variant">{item.variant || '50ml'}</p>
                    <div className="cart-item__row">
                      <div className="cart-item__qty-ctrl">
                        <button onClick={() => onUpdateQty(item.id, item.qty - 1)} aria-label="Decrease">−</button>
                        <span>{item.qty}</span>
                        <button onClick={() => onUpdateQty(item.id, item.qty + 1)} aria-label="Increase">+</button>
                      </div>
                      <span className="cart-item__price">₹{(item.price * item.qty).toLocaleString()}</span>
                    </div>
                  </div>
                  <button className="cart-item__remove" onClick={() => onRemove(item.id)} aria-label="Remove">✕</button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer — only when cart has items */}
        {cartItems.length > 0 && (
          <div className="cart-drawer__footer">
            {discount > 0 && (
              <div className="cart-drawer__discount-row">
                <span>🎉 Discount Applied ({Math.round(discount * 100)}% OFF)</span>
                <span className="cart-drawer__discount-amt">− ₹{discountAmt}</span>
              </div>
            )}
            <div className="cart-drawer__summary">
              <div className="cart-drawer__summary-row">
                <span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="cart-drawer__summary-row cart-drawer__summary-row--green">
                  <span>You Save</span><span>₹{discountAmt.toLocaleString()}</span>
                </div>
              )}
              <div className="cart-drawer__summary-row cart-drawer__summary-row--total">
                <span>Total</span><span>₹{total.toLocaleString()}</span>
              </div>
            </div>
            <button className="cart-drawer__checkout-btn">
              PROCEED TO CHECKOUT →
            </button>
            <p className="cart-drawer__taxes-note">Taxes & shipping calculated at checkout</p>
          </div>
        )}
      </div>
    </>
  );
}
