import { Link } from 'react-router-dom'
import { Sprout, Mail, Camera } from 'lucide-react'

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-brand">
        <Link to="/" className="brand">
          <Sprout size={27} />
          <span>root <b>&</b> rise</span>
        </Link>

        <p>Grow something beautiful.</p>
        <p>Making home gardening simple and enjoyable.</p>
      </div>

      <div className="footer-column">
        <h4>Explore</h4>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About Us</Link>
        <Link to="/guides">Gardening Guides</Link>
      </div>

      <div className="footer-column">
        <h4>Customer Support</h4>
        <Link to="/contact">Contact Us</Link>
        <Link to="/shipping">Shipping Policy</Link>
        <Link to="/returns">Return Policy</Link>
        <Link to="/privacy">Privacy Policy</Link>
      </div>

      <div className="footer-column">
        <h4>Get in touch</h4>

        <a href="mailto:hello@rootandrise.in">
          <Mail size={15} /> Email Us
        </a>

        <a href="#" aria-label="Instagram">
          <Camera size={15} /> Instagram
        </a>
      </div>

      <div className="copyright">
        © {new Date().getFullYear()} Root & Rise. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer
