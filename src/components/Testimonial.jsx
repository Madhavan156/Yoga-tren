import './Testimonial.css'

function Testimonial({ testimonial }) {
  return (
    <div className="testimonial">
      <div className="testimonial-content">
        <div className="testimonial-quote">❝</div>
        <p className="testimonial-text">{testimonial.text}</p>
        <div className="testimonial-quote end">❞</div>
      </div>
      
      <div className="testimonial-author">
        <div className="testimonial-avatar">
          <img src={testimonial.avatar} alt={testimonial.name} />
        </div>
        <div className="testimonial-info">
          <h4 className="testimonial-name">{testimonial.name}</h4>
          <p className="testimonial-role">{testimonial.role}</p>
        </div>
      </div>
    </div>
  )
}

export default Testimonial