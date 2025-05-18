import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'
import './CourseCard.css'

function CourseCard({ course }) {
  const { user, isEnrolled } = useAuth()
  const { addToCart } = useCart()
  
  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!user) {
      // Redirect to login if not authenticated
      window.location.href = '/login'
      return
    }
    
    if (addToCart(course)) {
      // Show success notification (could be enhanced with a toast library)
      alert('Course added to cart!')
    } else {
      alert('Course is already in your cart')
    }
  }
  
  const enrolled = user && isEnrolled(course.id)
  
  return (
    <div className="course-card">
      <div className="course-card-image">
        <img src={course.image} alt={course.title} />
        <div className="course-card-level">{course.level}</div>
      </div>
      
      <div className="course-card-content">
        <h3 className="course-card-title">{course.title}</h3>
        
        <div className="course-card-details">
          <div className="course-card-info">
            <span>Duration:</span> {course.duration}
          </div>
          <div className="course-card-info">
            <span>Sessions:</span> {course.sessions}
          </div>
        </div>
        
        <p className="course-card-description">{course.description}</p>
        
        <div className="course-card-footer">
          <div className="course-card-price">${course.price}</div>
          
          {enrolled ? (
            <Link to={`/my-courses`} className="btn-secondary">
              Continue Learning
            </Link>
          ) : (
            <div className="course-card-actions">
              <button 
                onClick={handleAddToCart} 
                className="btn-primary"
              >
                {user ? 'Add to Cart' : 'Login to Enroll'}
              </button>
              <Link to={`/courses/${course.id}`} className="btn-outline">
                Details
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CourseCard