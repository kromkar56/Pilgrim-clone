import { useState, useEffect, useRef } from 'react';
import './Navbar.css';

const navItems = [
  {
    label: 'Best Sellers',
    page: 'best-sellers',
    dropdown: [
      { label: 'Top Skincare', page: 'best-sellers' },
      { label: 'Top Haircare', page: 'best-sellers' },
      { label: 'Top Makeup', page: 'best-sellers' },
    ],
  },
  {
    label: 'Skin Care',
    page: 'skin-care',
    dropdown: [
      { label: 'Moisturizers', page: 'skin-care' },
      { label: 'Serums', page: 'skin-care' },
      { label: 'Sunscreens', page: 'skin-care' },
      { label: 'Face Wash', page: 'skin-care' },
      { label: 'Toners', page: 'skin-care' },
    ],
  },
  {
    label: 'Hair Care',
    page: 'hair-care',
    dropdown: [
      { label: 'Shampoo', page: 'hair-care' },
      { label: 'Conditioner', page: 'hair-care' },
      { label: 'Hair Oil', page: 'hair-care' },
      { label: 'Hair Masks', page: 'hair-care' },
    ],
  },
  {
    label: 'Makeup',
    page: 'makeup',
    dropdown: [
      { label: 'Lipstick', page: 'makeup' },
      { label: 'Foundation', page: 'makeup' },
      { label: 'Mascara', page: 'makeup' },
      { label: 'Eyeshadow', page: 'makeup' },
      { label: 'Blush', page: 'makeup' },
    ],
  },
  {
    label: 'Kits & Combos',
    page: 'kits-combos',
    dropdown: [
      { label: 'Skincare Kits', page: 'kits-combos' },
      { label: 'Haircare Kits', page: 'kits-combos' },
      { label: 'Gift Sets', page: 'kits-combos' },
    ],
  },
  {
    label: 'Collections',
    page: 'collections',
    dropdown: [
      { label: 'New Arrivals', page: 'collections' },
      { label: 'Summer Edit', page: 'collections' },
      { label: 'Winter Care', page: 'collections' },
    ],
  },
  {
    label: 'Fragrances',
    page: 'fragrances',
    dropdown: [
      { label: 'Perfumes', page: 'fragrances' },
      { label: 'Body Mists', page: 'fragrances' },
      { label: 'Roll-ons', page: 'fragrances' },
    ],
  },
  {
    label: 'Gifting',
    page: 'gifting',
    dropdown: [
      { label: 'Birthday Gifts', page: 'gifting' },
      { label: 'Anniversary Gifts', page: 'gifting' },
      { label: 'Corporate Gifts', page: 'gifting' },
    ],
  },
  {
    label: 'More',
    page: 'more',
    dropdown: [
      { label: 'Blog', page: 'more' },
      { label: 'About Us', page: 'more' },
      { label: 'Sustainability', page: 'more' },
    ],
  },
];

export default function Navbar({ activePage, setActivePage, cartCount = 0, onCartOpen }) {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (page) => {
    setActivePage(page);
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} ref={navRef}>
      {/* Top announcement bar */}
      <div className="navbar__announcement">
        🌿 Free shipping on orders above ₹499 &nbsp;|&nbsp; Use code <strong>PILGRIM10</strong> for 10% off
      </div>

      <div className="navbar__inner">
        {/* Logo */}
        <button className="navbar__logo" onClick={() => handleNavClick('home')} aria-label="Go Home">
          <img
            src="https://discoverpilgrim.com/cdn/shop/files/Pilgrim-New-Logo-Without-Tagline_280x.png"
            alt="pilgrim"
            className="navbar__logo-img"
          />
        </button>

        {/* Desktop Nav Links */}
        <ul className="navbar__links" role="menubar">
          {navItems.map((item) => (
            <li
              key={item.page}
              className={`navbar__item ${openDropdown === item.page ? 'navbar__item--open' : ''} ${activePage === item.page ? 'navbar__item--active' : ''}`}
              onMouseEnter={() => setOpenDropdown(item.page)}
              onMouseLeave={() => setOpenDropdown(null)}
              role="none"
            >
              <button
                className="navbar__link"
                onClick={() => handleNavClick(item.page)}
                role="menuitem"
                aria-haspopup="true"
                aria-expanded={openDropdown === item.page}
              >
                {item.label}
                <span className="navbar__chevron">›</span>
              </button>

              {item.dropdown && openDropdown === item.page && (
                <div className="navbar__dropdown" role="menu">
                  {item.dropdown.map((sub) => (
                    <button
                      key={sub.label}
                      className="navbar__dropdown-item"
                      onClick={() => handleNavClick(sub.page)}
                      role="menuitem"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Action Icons */}
        <div className="navbar__actions">
          <button className="navbar__icon-btn" aria-label="Search" onClick={() => handleNavClick('search')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
          <button className="navbar__icon-btn" aria-label="Account" onClick={() => handleNavClick('account')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
            </svg>
          </button>
          <button className="navbar__icon-btn" aria-label="Wishlist" onClick={() => handleNavClick('wishlist')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
          <button className="navbar__icon-btn navbar__cart-btn" aria-label="Cart" onClick={onCartOpen}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {cartCount > 0 && <span className="navbar__cart-badge">{cartCount}</span>}
          </button>

          {/* Hamburger (mobile) */}
          <button
            className={`navbar__hamburger ${mobileOpen ? 'navbar__hamburger--open' : ''}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`navbar__mobile-drawer ${mobileOpen ? 'navbar__mobile-drawer--open' : ''}`}>
        {navItems.map((item) => (
          <div key={item.page} className="navbar__mobile-group">
            <button
              className={`navbar__mobile-link ${activePage === item.page ? 'navbar__mobile-link--active' : ''}`}
              onClick={() => setOpenDropdown(openDropdown === item.page ? null : item.page)}
            >
              {item.label}
              <span className={`navbar__mobile-chevron ${openDropdown === item.page ? 'navbar__mobile-chevron--open' : ''}`}>›</span>
            </button>
            {openDropdown === item.page && (
              <div className="navbar__mobile-sub">
                {item.dropdown.map((sub) => (
                  <button key={sub.label} className="navbar__mobile-subitem" onClick={() => handleNavClick(sub.page)}>
                    {sub.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
        <div className="navbar__mobile-actions">
          <button onClick={() => handleNavClick('account')}>My Account</button>
          <button onClick={() => handleNavClick('wishlist')}>Wishlist</button>
          <button onClick={() => handleNavClick('cart')}>Cart ({cartCount})</button>
        </div>
      </div>
    </nav>
  );
}
