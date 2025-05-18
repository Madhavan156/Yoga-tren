import { createContext, useState, useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

// Create the authentication context
const AuthContext = createContext()

// Demo user credentials
const DEMO_USERS = [
  {
    id: '1',
    name: 'John Doe',
    email: 'demo@example.com',
    password: 'password123',
    enrolledCourses: ['1', '3']
  }
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    // Check if user is already logged in (from localStorage)
    const storedUser = localStorage.getItem('yoga_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  // Login function
  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      // Simulate API call
      setTimeout(() => {
        const foundUser = DEMO_USERS.find(
          u => u.email === email && u.password === password
        )
        
        if (foundUser) {
          // Create a sanitized user object (without password)
          const authUser = {
            id: foundUser.id,
            name: foundUser.name,
            email: foundUser.email,
            enrolledCourses: foundUser.enrolledCourses
          }
          
          setUser(authUser)
          localStorage.setItem('yoga_user', JSON.stringify(authUser))
          resolve(authUser)
        } else {
          reject(new Error('Invalid email or password'))
        }
      }, 800)
    })
  }

  // Signup function
  const signup = (name, email, password) => {
    return new Promise((resolve, reject) => {
      // Simulate API call
      setTimeout(() => {
        // Check if user already exists
        const userExists = DEMO_USERS.some(u => u.email === email)
        
        if (userExists) {
          reject(new Error('User already exists with this email'))
          return
        }
        
        // For demo, we'll just log the signup attempt
        console.log('Signup attempt:', { name, email, password })
        
        // Create a new user
        const newUser = {
          id: String(DEMO_USERS.length + 1),
          name,
          email,
          enrolledCourses: []
        }
        
        setUser(newUser)
        localStorage.setItem('yoga_user', JSON.stringify(newUser))
        resolve(newUser)
      }, 800)
    })
  }

  // Logout function
  const logout = () => {
    setUser(null)
    localStorage.removeItem('yoga_user')
    navigate('/')
  }

  // Check if user is enrolled in a course
  const isEnrolled = (courseId) => {
    return user?.enrolledCourses?.includes(courseId) || false
  }

  // Enroll user in a course
  const enrollInCourse = (courseId) => {
    if (!user) return false
    
    // Update user's enrolled courses
    const updatedUser = {
      ...user,
      enrolledCourses: [...(user.enrolledCourses || []), courseId]
    }
    
    setUser(updatedUser)
    localStorage.setItem('yoga_user', JSON.stringify(updatedUser))
    return true
  }

  // Provide context value
  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    isEnrolled,
    enrollInCourse
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}

// Custom hook to use auth context
export function useAuth() {
  return useContext(AuthContext)
}