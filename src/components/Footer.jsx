import './Footer.css';

export default function Footer({ setActivePage }) {
  return (
    <>
      {/* Community CTA (Optional, adding per Pilgrim Code style below promises) */}
      <div className="community-cta">
        <button className="community-cta__btn">HEAR FROM OUR PILGRIM TRIBE &rarr;</button>
      </div>

      {/* Scrolling Marquee Slider */}
      <div className="marquee-wrapper">
        <div className="marquee">
          <div className="marquee__track">
            {[...Array(6)].map((_, i) => (
              <span key={i} className="marquee__text">
                DISCOVER WORLD'S BEST BEAUTY SECRETS &bull; 
              </span>
            ))}
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="footer__inner">
          
          <div className="footer__col">
            <h4 className="footer__col-title">INFORMATION</h4>
            <ul className="footer__col-list">
              <li><a href="#" onClick={(e) => e.preventDefault()}>Track your order</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>About Us</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Contact Us</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>FAQ</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Careers</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Corporate Gifting</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Store Locator</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">IMPORTANT LINKS</h4>
            <ul className="footer__col-list">
              <li><a href="#" onClick={(e) => e.preventDefault()}>Shipping & Returns</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Terms & Conditions</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Privacy Policy</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Refund Policy</a></li>
              <li>
                <a href="#" onClick={(e) => e.preventDefault()} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  Download App <span className="footer__badge">EXCLUSIVE PERKS</span>
                </a>
              </li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Blogs</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Customer Love</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Pilgrim T-shirts</a></li>
            </ul>
          </div>

          <div className="footer__col footer__col--social">
            <h4 className="footer__col-title">YOU'LL LOVE US HERE</h4>
            <div className="footer__socials">
              <a href="#" aria-label="Facebook">
                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" aria-label="Instagram">
                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" aria-label="YouTube">
                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
              </a>
              <a href="#" aria-label="LinkedIn">
                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
            </div>
            {/* Adding the logo mark back nicely under socials for branding */}
            <div className="footer__logo-mark" style={{ marginTop: '20px' }}>
                <img
                  src="https://discoverpilgrim.com/cdn/shop/files/Pilgrim-New-Logo-Without-Tagline_280x.png"
                  alt="pilgrim"
                  style={{ height: '32px', filter: 'brightness(0)' }}
                />
            </div>
          </div>

        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Pilgrim India. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
