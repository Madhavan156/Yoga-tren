import { Link } from 'react-router-dom'
import './CourseCard.css'

function CourseCard({ course }) {
  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    // Simple cart functionality - just show alert
    alert('Course added to cart! (Demo functionality)')
  }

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
          
          <div className="course-card-actions">
            <button 
              onClick={handleAddToCart}
              className="btn-primary"
            >
              Add to Cart
            </button>
            <Link to={`/courses/${course.id}`} className="btn-outline">
              Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseCard
