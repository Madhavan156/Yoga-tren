import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Testimonial from "../components/Testimonial";
import CourseCard from "../components/CourseCard";
import courses from "../data/courses";
import testimonials from "../data/testimonials";
import "./HomePage.css";

function HomePage() {
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const [featuredTestimonials, setFeaturedTestimonials] = useState([]);

  useEffect(() => {
    setFeaturedCourses(courses.slice(0, 3));

    setFeaturedTestimonials(testimonials.slice(0, 3));

    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="slide-in-up">Transform Your Life Through Yoga</h1>
              <p className="slide-in-up">
                Discover the perfect balance of mind, body, and spirit with our
                expert-led online yoga courses designed for all levels and
                lifestyles.
              </p>
              <div className="hero-buttons slide-in-up">
                <Link to="/courses" className="btn btn-primary">
                  Explore Courses
                </Link>
                <Link to="/signup" className="btn btn-outline">
                  Join Today
                </Link>
              </div>
            </div>
            <div className="hero-image slide-in-up">
              <img
                src="https://images.pexels.com/photos/3822672/pexels-photo-3822672.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt="Woman practicing yoga"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section section">
        <div className="container">
          <div className="section-title">
            <h2>Why Choose SoulFlow Yoga</h2>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <span className="material-icons">video_library</span>
              </div>
              <h3>Expert-Led HD Videos</h3>
              <p>
                Learn from certified instructors with beautifully filmed,
                high-definition videos that show every detail of each movement.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <span className="material-icons">person</span>
              </div>
              <h3>Personalized Programs</h3>
              <p>
                Find the perfect yoga journey for your needs with courses
                tailored to different levels, goals, and preferences.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <span className="material-icons">schedule</span>
              </div>
              <h3>Practice Anytime, Anywhere</h3>
              <p>
                Access your courses 24/7 from any device, allowing you to
                maintain your practice regardless of your schedule or location.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <span className="material-icons">people</span>
              </div>
              <h3>Supportive Community</h3>
              <p>
                Connect with fellow yoga practitioners around the world, sharing
                experiences and growing together on your wellness journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="courses-section section">
        <div className="container">
          <div className="section-title">
            <h2>Featured Courses</h2>
          </div>

          <div className="courses-grid">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          <div className="courses-cta">
            <Link to="/courses" className="btn btn-primary">
              View All Courses
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section section">
        <div className="container">
          <div className="section-title">
            <h2>How It Works</h2>
          </div>

          <div className="steps-container">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Choose Your Course</h3>
              <p>
                Browse our diverse catalog and select the yoga experience that
                aligns with your goals and lifestyle.
              </p>
            </div>

            <div className="step-connector"></div>

            <div className="step">
              <div className="step-number">2</div>
              <h3>Enroll & Access</h3>
              <p>
                Complete your enrollment and gain immediate access to all course
                materials and community features.
              </p>
            </div>

            <div className="step-connector"></div>

            <div className="step">
              <div className="step-number">3</div>
              <h3>Practice & Transform</h3>
              <p>
                Follow your personalized schedule or practice at your own pace,
                tracking your progress and transformation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section section">
        <div className="container">
          <div className="section-title">
            <h2>What Our Students Say</h2>
          </div>

          <div className="testimonials-grid">
            {featuredTestimonials.map((testimonial) => (
              <Testimonial key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>

          <div className="testimonials-cta">
            <Link to="/courses" className="btn btn-primary">
              Start Your Journey Today
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Transform Your Life?</h2>
            <p>
              Join thousands of students worldwide who have discovered the
              life-changing benefits of our online yoga courses.
            </p>
            <Link to="/signup" className="btn btn-primary">
              Sign Up Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
