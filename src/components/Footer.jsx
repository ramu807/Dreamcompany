export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="logo-icon">☽</span>
          <span className="logo-text">DreamGrid Sleep Co.</span>
          <p className="footer-tagline">Better sleep. Better life.</p>
        </div>
        <div className="footer-links">
          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li>Mattresses</li>
              <li>Pillows</li>
              <li>Bedding</li>
              <li>Accessories</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li>About Us</li>
              <li>Sleep Blog</li>
              <li>Reviews</li>
              <li>Contact</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li>FAQ</li>
              <li>Shipping</li>
              <li>Returns</li>
              <li>Warranty</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} DreamGrid Sleep Co. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
