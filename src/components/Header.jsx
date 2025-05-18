import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'
import './Header.css'

function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const { itemCount } = useCart()
  const location = useLocation()
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location])
  
  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <Link to="/">
              <h1>YogaTren</h1>
            </Link>
          </div>
          
          <nav className={`nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              
              {user ? (
                <>
                  <li className="nav-item-highlight">
                    <Link to="/my-courses">My Courses</Link>
                  </li>
                  <li>
                    <button onClick={logout} className="nav-button">Logout</button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link to="/login">Login</Link>
                  </li>
                  <li className="nav-item-highlight">
                    <Link to="/signup">Sign Up</Link>
                  </li>
                </>
              )}
              
              {itemCount > 0 && (
                <li className="cart-icon">
                  <Link to="/checkout">
                    <span className="material-icons">shopping_cart</span>
                    <span className="cart-count">{itemCount}</span>
                  </Link>
                </li>
              )}
            </ul>
          </nav>
          
          <div 
            className={`mobile-menu-toggle ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header