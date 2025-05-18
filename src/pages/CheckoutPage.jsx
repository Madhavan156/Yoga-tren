import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'
import './CheckoutPage.css'

function CheckoutPage() {
  const { user, enrollInCourse } = useAuth()
  const { cart, removeFromCart, clearCart, getTotal } = useCart()
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    cardName: '',
    cardNumber: '',
    expMonth: '',
    expYear: '',
    cvv: ''
  })
  
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  
  const handleInputChange = (e) => {
    const { name, value } = e.target
    
    setFormData({
      ...formData,
      [name]: value
    })
    
    // Clear error when field is edited
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null
      })
    }
  }
  
  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.cardName.trim()) {
      newErrors.cardName = 'Name on card is required'
    }
    
    if (!formData.cardNumber.trim()) {
      newErrors.cardNumber = 'Card number is required'
    } else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) {
      newErrors.cardNumber = 'Enter a valid 16-digit card number'
    }
    
    if (!formData.expMonth.trim()) {
      newErrors.expMonth = 'Required'
    }
    
    if (!formData.expYear.trim()) {
      newErrors.expYear = 'Required'
    }
    
    if (!formData.cvv.trim()) {
      newErrors.cvv = 'Required'
    } else if (!/^\d{3,4}$/.test(formData.cvv)) {
      newErrors.cvv = 'Invalid CVV'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      setLoading(true)
      
      // Simulate payment processing
      setTimeout(() => {
        // Enroll user in all courses in cart
        cart.forEach(course => {
          enrollInCourse(course.id)
        })
        
        // Clear the cart
        clearCart()
        
        // Redirect to my courses page
        navigate('/my-courses')
        
        setLoading(false)
      }, 1500)
    }
  }
  
  const total = getTotal()
  
  if (!user) {
    navigate('/login')
    return null
  }
  
  if (cart.length === 0) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="empty-cart">
            <h2>Your Cart is Empty</h2>
            <p>You don't have any courses in your cart.</p>
            <button 
              onClick={() => navigate('/courses')}
              className="btn btn-primary"
            >
              Browse Courses
            </button>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="checkout-page">
      <div className="container">
        <h1>Checkout</h1>
        
        <div className="checkout-container">
          <div className="checkout-form-container">
            <h2>Payment Information</h2>
            
            <form onSubmit={handleSubmit} className="checkout-form">
              <div className="form-group">
                <label htmlFor="cardName">Name on Card</label>
                <input
                  type="text"
                  id="cardName"
                  name="cardName"
                  className={`form-control ${errors.cardName ? 'error' : ''}`}
                  value={formData.cardName}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                />
                {errors.cardName && <div className="form-error">{errors.cardName}</div>}
              </div>
              
              <div className="form-group">
                <label htmlFor="cardNumber">Card Number</label>
                <input
                  type="text"
                  id="cardNumber"
                  name="cardNumber"
                  className={`form-control ${errors.cardNumber ? 'error' : ''}`}
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                />
                {errors.cardNumber && <div className="form-error">{errors.cardNumber}</div>}
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="expMonth">Expiration Date</label>
                  <div className="expiration-inputs">
                    <select
                      id="expMonth"
                      name="expMonth"
                      className={`form-control ${errors.expMonth ? 'error' : ''}`}
                      value={formData.expMonth}
                      onChange={handleInputChange}
                    >
                      <option value="">Month</option>
                      {[...Array(12)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {(i + 1).toString().padStart(2, '0')}
                        </option>
                      ))}
                    </select>
                    
                    <select
                      id="expYear"
                      name="expYear"
                      className={`form-control ${errors.expYear ? 'error' : ''}`}
                      value={formData.expYear}
                      onChange={handleInputChange}
                    >
                      <option value="">Year</option>
                      {[...Array(10)].map((_, i) => {
                        const year = new Date().getFullYear() + i
                        return (
                          <option key={year} value={year}>
                            {year}
                          </option>
                        )
                      })}
                    </select>
                  </div>
                  {(errors.expMonth || errors.expYear) && 
                    <div className="form-error">
                      {errors.expMonth || errors.expYear}
                    </div>
                  }
                </div>
                
                <div className="form-group">
                  <label htmlFor="cvv">CVV</label>
                  <input
                    type="text"
                    id="cvv"
                    name="cvv"
                    className={`form-control ${errors.cvv ? 'error' : ''}`}
                    value={formData.cvv}
                    onChange={handleInputChange}
                    maxLength="4"
                    placeholder="123"
                  />
                  {errors.cvv && <div className="form-error">{errors.cvv}</div>}
                </div>
              </div>
              
              <div className="checkout-note">
                <p>
                  <em>
                    This is a demo checkout. No actual payment will be processed.
                    You can use any test values for the payment form.
                  </em>
                </p>
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary btn-block checkout-btn"
                disabled={loading}
              >
                {loading ? 'Processing...' : `Complete Purchase • $${total.toFixed(2)}`}
              </button>
            </form>
          </div>
          
          <div className="order-summary">
            <h2>Order Summary</h2>
            
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-image">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="cart-item-info">
                    <h3>{item.title}</h3>
                    <p>{item.level} • {item.duration}</p>
                    <p className="cart-item-price">${item.price.toFixed(2)}</p>
                  </div>
                  <button 
                    className="remove-item"
                    onClick={() => removeFromCart(item.id)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            
            <div className="order-totals">
              <div className="total-row">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Tax</span>
                <span>$0.00</span>
              </div>
              <div className="total-row total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage