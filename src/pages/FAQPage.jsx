import { useState } from 'react'
import faqs from '../data/faqs'
import './TextPages.css'

function FAQPage() {
  const [activeIndex, setActiveIndex] = useState(null)
  
  const toggleFAQ = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null)
    } else {
      setActiveIndex(index)
    }
  }
  
  return (
    <div className="text-page">
      <div className="container">
        <div className="text-page-content">
          <h1>Frequently Asked Questions</h1>
          
          <p className="page-description">
            Find answers to common questions about our online yoga courses, 
            technical requirements, and account information.
          </p>
          
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div 
                key={faq.id} 
                className={`faq-item ${activeIndex === index ? 'active' : ''}`}
              >
                <div 
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                >
                  <h3>{faq.question}</h3>
                  <span className="faq-icon">
                    {activeIndex === index ? '−' : '+'}
                  </span>
                </div>
                
                {activeIndex === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="faq-contact">
            <h2>Still Have Questions?</h2>
            <p>
              If you couldn't find the answer you were looking for, please don't hesitate to reach out to our support team.
            </p>
            <a href="mailto:support@soulflow.com" className="btn btn-primary">
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FAQPage