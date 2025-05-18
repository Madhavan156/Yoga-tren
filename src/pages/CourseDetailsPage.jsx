import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'
import courses from '../data/courses'
import faqs from '../data/faqs'
import './CourseDetailsPage.css'

function CourseDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isEnrolled } = useAuth()
  const { addToCart } = useCart()
  
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedAccordion, setSelectedAccordion] = useState(null)
  
  useEffect(() => {
    // Find course by ID
    const foundCourse = courses.find(c => c.id === id)
    
    if (foundCourse) {
      setCourse(foundCourse)
    } else {
      // Course not found, redirect to courses page
      navigate('/courses')
    }
    
    setLoading(false)
    
    // Scroll to top
    window.scrollTo(0, 0)
  }, [id, navigate])
  
  const handleEnroll = () => {
    if (!user) {
      navigate('/login')
      return
    }
    
    addToCart(course)
    navigate('/checkout')
  }
  
  const toggleAccordion = (index) => {
    if (selectedAccordion === index) {
      setSelectedAccordion(null)
    } else {
      setSelectedAccordion(index)
    }
  }
  
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading course details...</p>
      </div>
    )
  }
  
  if (!course) {
    return null
  }
  
  const enrolled = user && isEnrolled(course.id)
  
  return (
    <div className="course-details-page">
      <div className="course-header">
        <div className="container">
          <div className="course-header-content">
            <div className="course-info">
              <div className="course-badge">{course.level}</div>
              <h1>{course.title}</h1>
              <p className="course-description">{course.description}</p>
              
              <div className="course-meta">
                <div className="meta-item">
                  <span className="meta-label">Instructor:</span>
                  <span className="meta-value">{course.instructor}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Duration:</span>
                  <span className="meta-value">{course.duration}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Sessions:</span>
                  <span className="meta-value">{course.sessions}</span>
                </div>
              </div>
            </div>
            
            <div className="course-actions">
              <div className="course-price">${course.price}</div>
              
              {enrolled ? (
                <button 
                  className="btn btn-primary"
                  onClick={() => navigate('/my-courses')}
                >
                  Go to Course
                </button>
              ) : (
                <button 
                  className="btn btn-primary"
                  onClick={handleEnroll}
                >
                  {user ? 'Enroll Now' : 'Login to Enroll'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <div className="container">
        <div className="course-details-content">
          <div className="course-tabs">
            <button 
              className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button 
              className={`tab ${activeTab === 'curriculum' ? 'active' : ''}`}
              onClick={() => setActiveTab('curriculum')}
            >
              Curriculum
            </button>
            <button 
              className={`tab ${activeTab === 'faq' ? 'active' : ''}`}
              onClick={() => setActiveTab('faq')}
            >
              FAQ
            </button>
          </div>
          
          <div className="tab-content">
            {activeTab === 'overview' && (
              <div className="overview-tab">
                <div className="course-features">
                  <h3>What You'll Learn</h3>
                  <ul className="features-list">
                    {course.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="course-suitable">
                  <h3>This Course is Perfect For:</h3>
                  <div className="suitable-tags">
                    {course.suitable.map((tag, index) => (
                      <span key={index} className="tag">
                        {tag.charAt(0).toUpperCase() + tag.slice(1)}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="course-image">
                  <img src={course.image} alt={course.title} />
                </div>
              </div>
            )}
            
            {activeTab === 'curriculum' && (
              <div className="curriculum-tab">
                <h3>Course Curriculum</h3>
                
                <div className="curriculum-accordion">
                  {course.curriculum.map((week, index) => (
                    <div 
                      key={index} 
                      className={`accordion-item ${selectedAccordion === index ? 'active' : ''}`}
                    >
                      <div 
                        className="accordion-header"
                        onClick={() => toggleAccordion(index)}
                      >
                        <h4>Week {week.week}: {week.title}</h4>
                        <span className="accordion-icon">
                          {selectedAccordion === index ? '−' : '+'}
                        </span>
                      </div>
                      
                      {selectedAccordion === index && (
                        <div className="accordion-content">
                          <ul className="lessons-list">
                            {week.lessons.map((lesson, lessonIndex) => (
                              <li key={lessonIndex} className="lesson-item">
                                <div className="lesson-info">
                                  <span className="lesson-title">{lesson.title}</span>
                                  <span className="lesson-duration">{lesson.duration}</span>
                                </div>
                                
                                {enrolled ? (
                                  <a href="#" className="btn-outline btn-sm">Watch</a>
                                ) : (
                                  <span className="lesson-locked">
                                    <span className="material-icons">lock</span>
                                  </span>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {activeTab === 'faq' && (
              <div className="faq-tab">
                <h3>Frequently Asked Questions</h3>
                
                <div className="faq-accordion">
                  {faqs.slice(0, 5).map((faq, index) => (
                    <div 
                      key={faq.id} 
                      className={`accordion-item ${selectedAccordion === index ? 'active' : ''}`}
                    >
                      <div 
                        className="accordion-header"
                        onClick={() => toggleAccordion(index)}
                      >
                        <h4>{faq.question}</h4>
                        <span className="accordion-icon">
                          {selectedAccordion === index ? '−' : '+'}
                        </span>
                      </div>
                      
                      {selectedAccordion === index && (
                        <div className="accordion-content">
                          <p>{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="course-cta">
          <div className="cta-card">
            <h3>Ready to Transform Your Practice?</h3>
            <p>
              Join {course.instructor} and thousands of students in this
              transformative yoga experience.
            </p>
            
            {enrolled ? (
              <button 
                className="btn btn-primary btn-block"
                onClick={() => navigate('/my-courses')}
              >
                Continue Learning
              </button>
            ) : (
              <button 
                className="btn btn-primary btn-block"
                onClick={handleEnroll}
              >
                {user ? `Enroll for $${course.price}` : 'Login to Enroll'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseDetailsPage