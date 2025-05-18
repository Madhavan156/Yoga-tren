import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import courses from '../data/courses'
import './MyCoursesPage.css'

function MyCoursesPage() {
  const { user } = useAuth()
  const [myCourses, setMyCourses] = useState([])
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [selectedLesson, setSelectedLesson] = useState(null)
  
  useEffect(() => {
    // Get enrolled courses
    if (user && user.enrolledCourses) {
      const userCourses = courses.filter(course => 
        user.enrolledCourses.includes(course.id)
      )
      setMyCourses(userCourses)
      
      if (userCourses.length > 0) {
        setSelectedCourse(userCourses[0])
        
        // Set first lesson of first week as default
        if (userCourses[0].curriculum && 
            userCourses[0].curriculum.length > 0 &&
            userCourses[0].curriculum[0].lessons.length > 0) {
          setSelectedLesson(userCourses[0].curriculum[0].lessons[0])
        }
      }
    }
    
    // Scroll to top
    window.scrollTo(0, 0)
  }, [user])
  
  const handleCourseSelect = (course) => {
    setSelectedCourse(course)
    
    // Reset selected lesson to first lesson of first week
    if (course.curriculum && 
        course.curriculum.length > 0 &&
        course.curriculum[0].lessons.length > 0) {
      setSelectedLesson(course.curriculum[0].lessons[0])
    } else {
      setSelectedLesson(null)
    }
  }
  
  const handleLessonSelect = (lesson) => {
    setSelectedLesson(lesson)
  }
  
  if (myCourses.length === 0) {
    return (
      <div className="my-courses-page">
        <div className="container">
          <h1>My Courses</h1>
          
          <div className="no-courses">
            <p>You are not enrolled in any courses yet.</p>
            <a href="/courses" className="btn btn-primary">Browse Courses</a>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="my-courses-page">
      <div className="container">
        <h1>My Courses</h1>
        
        <div className="courses-dashboard">
          <div className="enrolled-courses">
            <h2>Enrolled Courses</h2>
            
            <div className="enrolled-courses-list">
              {myCourses.map(course => (
                <div 
                  key={course.id}
                  className={`enrolled-course ${selectedCourse && selectedCourse.id === course.id ? 'active' : ''}`}
                  onClick={() => handleCourseSelect(course)}
                >
                  <div className="enrolled-course-image">
                    <img src={course.image} alt={course.title} />
                  </div>
                  <div className="enrolled-course-info">
                    <h3>{course.title}</h3>
                    <p>{course.level} • {course.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {selectedCourse && (
            <div className="course-content">
              <div className="course-header">
                <h2>{selectedCourse.title}</h2>
                <p>Instructor: {selectedCourse.instructor}</p>
              </div>
              
              <div className="course-lessons">
                <div className="lessons-sidebar">
                  <h3>Course Content</h3>
                  
                  {selectedCourse.curriculum.map((week, weekIndex) => (
                    <div key={weekIndex} className="curriculum-week">
                      <h4>Week {week.week}: {week.title}</h4>
                      
                      <div className="week-lessons">
                        {week.lessons.map((lesson, lessonIndex) => (
                          <div 
                            key={lessonIndex}
                            className={`lesson ${selectedLesson && selectedLesson.title === lesson.title ? 'active' : ''}`}
                            onClick={() => handleLessonSelect(lesson)}
                          >
                            <div className="lesson-info">
                              <p className="lesson-title">{lesson.title}</p>
                              <p className="lesson-duration">{lesson.duration}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="lesson-content">
                  {selectedLesson ? (
                    <>
                      <div className="video-container">
                        <div className="placeholder-video">
                          <div className="placeholder-content">
                            <span className="material-icons">play_circle</span>
                            <p>{selectedLesson.title}</p>
                            <p className="placeholder-description">
                              This is a placeholder for the video content.
                              In a real application, a video player would be displayed here.
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="lesson-details">
                        <h3>{selectedLesson.title}</h3>
                        <p className="lesson-duration">Duration: {selectedLesson.duration}</p>
                        
                        <div className="lesson-description">
                          <p>
                            This is where the lesson description would be displayed.
                            It would include details about the specific poses, breathing techniques,
                            and other instruction related to this particular lesson.
                          </p>
                          <p>
                            Additional resources like downloadable materials, practice notes,
                            and recommended schedules would also be available here.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="no-lesson-selected">
                      <p>Select a lesson from the curriculum to begin.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MyCoursesPage