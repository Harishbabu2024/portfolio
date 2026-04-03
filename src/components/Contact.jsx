import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
      });
      if (response.ok) {
        form.reset();
        alert("Thank you! Your message has been sent successfully.");
      } else {
        alert("Oops! There was a problem submitting your form.");
      }
    } catch (error) {
      alert("Oops! There was a problem submitting your form.");
    }
  };

  return (
    <section className="section" id="contact" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2 className="section-title">Let's <span className="gradient-text">Connect</span></h2>
        
        <div className="contact-container">
          <div className="contact-info glass-card">
            <h3 className="contact-subtitle">Contact Information</h3>
            <p className="contact-text">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
            
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon-wrapper"><Mail size={20} /></div>
                <div>
                  <h4 className="contact-label">Email</h4>
                  <p className="contact-value">harishbabu17081@gmail.com</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon-wrapper"><Phone size={20} /></div>
                <div>
                  <h4 className="contact-label">Phone</h4>
                  <p className="contact-value">+91 8300244942</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon-wrapper"><MapPin size={20} /></div>
                <div>
                  <h4 className="contact-label">Location</h4>
                  <p className="contact-value">Madurai - Tamilnadu</p>
                </div>
              </div>
            </div>
          </div>
          
          <form className="contact-form glass-card" action="https://formsubmit.co/harishbabu17081@gmail.com" method="POST" onSubmit={handleSubmit}>
            <h3 className="contact-subtitle">Send me a message</h3>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" name="name" placeholder="John Doe" className="form-control" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input type="email" id="email" name="email" placeholder="john@example.com" className="form-control" required />
            </div>
            <div className="form-group">
              <label htmlFor="mobile">Mobile Number (Optional)</label>
              <input type="tel" id="mobile" name="mobile" placeholder="+91 0000000000" className="form-control" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="4" placeholder="How can I help you?" className="form-control" required></textarea>
            </div>
            {/* FormSubmit configuration for returning to the same page smoothly */}
            <input type="hidden" name="_subject" value="New message from your Portfolio!" />
            <input type="hidden" name="_captcha" value="false" />
            <button type="submit" className="btn btn-primary w-full">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
