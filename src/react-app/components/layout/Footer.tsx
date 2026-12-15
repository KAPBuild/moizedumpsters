import './Footer.css';
import { CONTACT_INFO } from '../../constants/contact';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Column 1: Our Address */}
        <div className="footer-column">
          <h3 className="footer-heading">OUR ADDRESS</h3>
          <div className="footer-items">
            {/* Location */}
            <div className="address-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v8M8 12h8" />
              </svg>
              <span className="address-text">Serving the Capital Region, NY</span>
            </div>

            {/* Phone */}
            <div className="address-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" />
              </svg>
              <a href={`tel:${CONTACT_INFO.phone}`} className="address-text footer-link">
                {CONTACT_INFO.phone}
              </a>
            </div>

            {/* Hours */}
            <div className="address-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span className="address-text">Mon - Sat: 7am - 7pm</span>
            </div>
          </div>
        </div>

        {/* Column 2: Our Services */}
        <div className="footer-column">
          <h3 className="footer-heading">OUR SERVICES</h3>
          <div className="footer-items">
            <a href="/services" className="footer-link footer-link-item">
              <span className="chevron">&gt;</span>
              <span>Residential Dumpsters</span>
            </a>
            <a href="/services" className="footer-link footer-link-item">
              <span className="chevron">&gt;</span>
              <span>Construction Dumpsters</span>
            </a>
            <a href="/services" className="footer-link footer-link-item">
              <span className="chevron">&gt;</span>
              <span>Commercial Dumpsters</span>
            </a>
          </div>
        </div>

        {/* Column 3: Roll Off Sizes */}
        <div className="footer-column">
          <h3 className="footer-heading">ROLL OFF SIZES</h3>
          <div className="footer-items">
            <a href="/services" className="footer-link footer-link-item">
              <span className="chevron">&gt;</span>
              <span>15 Yard Dumpsters</span>
            </a>
            <a href="/services" className="footer-link footer-link-item">
              <span className="chevron">&gt;</span>
              <span>20 Yard Dumpsters</span>
            </a>
            <a href="/services" className="footer-link footer-link-item">
              <span className="chevron">&gt;</span>
              <span>30 Yard Dumpsters</span>
            </a>
          </div>
        </div>

        {/* Column 4: Connect & Quick Links */}
        <div className="footer-column">
          {/* Connect With Us Section */}
          <div>
            <h3 className="footer-heading">CONNECT WITH US</h3>
            <div className="social-icons">
              <a href="https://www.facebook.com/moizedumpsters" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="20" cy="20" r="19" fill="none" stroke="white" strokeWidth="1.5" />
                  <path d="M22.5 14.5h2.5V11h-3c-2.76 0-5 2.24-5 5v2.5h-2.5V22h2.5v8h3.5v-8h2.5l.5-3.5h-3V16c0-.83.67-1.5 1.5-1.5z" fill="white" />
                </svg>
              </a>
              <a href="https://www.instagram.com/moizedumpsters" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="20" cy="20" r="19" fill="none" stroke="white" strokeWidth="1.5" />
                  <rect x="12" y="12" width="16" height="16" rx="4.5" ry="4.5" fill="none" stroke="white" strokeWidth="1.8" />
                  <circle cx="20" cy="20" r="3.8" fill="none" stroke="white" strokeWidth="1.8" />
                  <circle cx="25.2" cy="14.8" r="1.1" fill="white" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links Section */}
          <div className="quick-links-section">
            <h3 className="footer-heading">QUICK LINKS</h3>
            <div className="footer-items">
              <a href="/" className="footer-link footer-link-item">
                <span className="chevron">&gt;</span>
                <span>Home</span>
              </a>
              <a href="/services" className="footer-link footer-link-item">
                <span className="chevron">&gt;</span>
                <span>About Us</span>
              </a>
              <a href="/faq" className="footer-link footer-link-item">
                <span className="chevron">&gt;</span>
                <span>FAQ</span>
              </a>
              <a href="/contact" className="footer-link footer-link-item">
                <span className="chevron">&gt;</span>
                <span>Contact Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
