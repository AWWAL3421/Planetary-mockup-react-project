import React, { useState } from 'react';
import './ContactForm.css';

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const endpoint = "https://whitebricks.com/tsacademy.php";
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

  
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
      .then((response) => {
        if (response.ok) {
          setSubmitted(true);
          e.target.reset();
        }
      })
      .catch((error) => console.error('Submission Error:', error));
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2>Have Questions About Planetary Science?</h2>
        <p>Interested in learning more about space, astronomy, or how planetary data is collected and analyzed? Reach out and we'll get back to you.</p>

        {submitted && <div className="success-banner">Message sent successfully!</div>}

        <form className="contact-form" onSubmit={handleSubmit}>
          {/* Name and Email Row */}
          <div className="form-row">
            <div className="form-group">
              <label>Full Name <span className="req">*</span></label>
              <input type="text" name="name" placeholder="Full name" required />
            </div>
            <div className="form-group">
              <label>Email <span className="req">*</span></label>
              <input type="email" name="email" placeholder="example@example.com" required />
            </div>
          </div>

          {/* City and Phone Row */}
          <div className="form-row">
            <div className="form-group">
              <label>City <span className="req">*</span></label>
              <select name="city" required defaultValue="">
                <option value="" disabled>Choose city</option>
                <option value="new-york">New York</option>
                <option value="london">London</option>
                <option value="tokyo">Tokyo</option>
                <option value="lagos">Lagos</option>
              </select>
            </div>
            <div className="form-group">
              <label>Phone Number <span className="req">*</span></label>
              <input type="tel" name="phone" placeholder="Please enter a valid phone number" required />
            </div>
          </div>

          {/* Message and Radio/Checkboxes Row */}
          <div className="form-row split">
            <div className="form-group">
              <label>Message <span className="req">*</span></label>
              <textarea name="message" rows="6" placeholder="Enter your message" required></textarea>
              <small>100 characters</small>
            </div>

            <div className="form-options">
              <div className="option-block">
                <label>How should we contact you?</label>
                <div className="radio-group">
                  <label><input type="radio" name="contactMethod" value="phone" /> Phone</label>
                  <label><input type="radio" name="contactMethod" value="email" /> Email</label>
                  <label><input type="radio" name="contactMethod" value="both" /> Both</label>
                </div>
              </div>

              <div className="option-block">
                <label>How did you hear about us?</label>
                <div className="checkbox-group">
                  <label><input type="checkbox" name="source" value="friend" /> Friend</label>
                  <label><input type="checkbox" name="source" value="academy" /> TS Academy</label>
                  <label><input type="checkbox" name="source" value="others" /> Others</label>
                </div>
              </div>
            </div>
          </div>

          <button type="submit" className="submit-btn">Submit <span>&rsaquo;</span></button>
        </form>
      </div>
    </section>
  );
}

export default ContactForm;