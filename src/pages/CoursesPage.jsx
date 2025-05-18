import { useState, useEffect } from 'react'
import CourseCard from '../components/CourseCard'
import courses from '../data/courses'
import './CoursesPage.css'

function CoursesPage() {
  const [filteredCourses, setFilteredCourses] = useState([])
  const [filters, setFilters] = useState({
    level: 'all',
    gender: 'all',
    weeklyCommitment: 'all',
    search: ''
  })
  
  useEffect(() => {
    // Apply filters when filters change
    let results = [...courses]
    
    // Filter by level
    if (filters.level !== 'all') {
      results = results.filter(course => 
        course.level.toLowerCase() === filters.level.toLowerCase()
      )
    }
    
    // Filter by gender
    if (filters.gender !== 'all') {
      results = results.filter(course => 
        course.suitable.includes(filters.gender.toLowerCase())
      )
    }
    
    // Filter by weekly commitment
    if (filters.weeklyCommitment !== 'all') {
      const commitment = parseInt(filters.weeklyCommitment)
      results = results.filter(course => 
        course.weeklyCommitment <= commitment
      )
    }
    
    // Filter by search term
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      results = results.filter(course => 
        course.title.toLowerCase().includes(searchTerm) || 
        course.description.toLowerCase().includes(searchTerm)
      )
    }
    
    setFilteredCourses(results)
  }, [filters])
  
  const handleFilterChange = (e) => {
    const { name, value } = e.target
    setFilters(prev => ({
      ...prev,
      [name]: value
    }))
  }
  
  const resetFilters = () => {
    setFilters({
      level: 'all',
      gender: 'all',
      weeklyCommitment: 'all',
      search: ''
    })
  }
  
  return (
    <div className="courses-page">
      <div className="courses-hero">
        <div className="container">
          <h1>Discover Our Yoga Courses</h1>
          <p>
            Find the perfect yoga practice for your needs and transform your
            mind, body, and spirit with our expert-led courses.
          </p>
        </div>
      </div>
      
      <div className="container">
        <div className="courses-content">
          <aside className="courses-sidebar">
            <div className="filter-section">
              <h3>Filter Courses</h3>
              
              <div className="form-group">
                <label htmlFor="search">Search</label>
                <input
                  type="text"
                  id="search"
                  name="search"
                  className="form-control"
                  placeholder="Search courses..."
                  value={filters.search}
                  onChange={handleFilterChange}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="level">Experience Level</label>
                <select
                  id="level"
                  name="level"
                  className="form-control"
                  value={filters.level}
                  onChange={handleFilterChange}
                >
                  <option value="all">All Levels</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="gender">Gender Focus</label>
                <select
                  id="gender"
                  name="gender"
                  className="form-control"
                  value={filters.gender}
                  onChange={handleFilterChange}
                >
                  <option value="all">All Genders</option>
                  <option value="women">Women</option>
                  <option value="men">Men</option>
                  <option value="prenatal">Prenatal</option>
                  <option value="seniors">Seniors</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="weeklyCommitment">Weekly Commitment</label>
                <select
                  id="weeklyCommitment"
                  name="weeklyCommitment"
                  className="form-control"
                  value={filters.weeklyCommitment}
                  onChange={handleFilterChange}
                >
                  <option value="all">Any Commitment</option>
                  <option value="2">2 sessions or less</option>
                  <option value="3">3 sessions or less</option>
                  <option value="4">4 sessions or less</option>
                </select>
              </div>
              
              <button 
                className="btn btn-outline btn-block" 
                onClick={resetFilters}
              >
                Reset Filters
              </button>
            </div>
          </aside>
          
          <div className="courses-list">
            <div className="courses-header">
              <h2>Available Courses</h2>
              <p>Showing {filteredCourses.length} courses</p>
            </div>
            
            {filteredCourses.length > 0 ? (
              <div className="courses-grid">
                {filteredCourses.map(course => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <div className="no-courses">
                <p>No courses match your current filters.</p>
                <button 
                  className="btn btn-primary" 
                  onClick={resetFilters}
                >
                  View All Courses
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CoursesPage