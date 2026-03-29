import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section about">
            <h3>YogaTren</h3>
            <p>Transforming lives through the practice of yoga, one breath at a time.</p>
            <div className="contact">
              <p><span>Email:</span> sanjay@yogatren.com</p>
              <p><span>Phone:</span> 9361799097</p>
              <p><span>Address:</span> Coimbatore ,pollachi</p>
            </div>
            <div className="socials">
             
            </div>
          </div>
          
          <div className="footer-section links">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            </ul>
          </div>
          
          <div className="footer-section newsletter">
            <h3>Stay Connected</h3>
            <p>Subscribe to our newsletter for the latest updates, tips, and special offers.</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Enter your email address" required />
              <button type="submit" className="btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} YogaTren. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer