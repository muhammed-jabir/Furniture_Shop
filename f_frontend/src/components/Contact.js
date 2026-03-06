import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will contact you within 24 hours.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'General Inquiry',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: 'map-marker-alt',
      title: 'Visit Our Showroom',
      details: ['123 Furniture Street', 'Design District, NY 10001'],
      link: '#'
    },
    {
      icon: 'phone',
      title: 'Call Us',
      details: ['+1 (555) 123-4567', 'Mon-Fri: 9am-6pm EST'],
      link: 'tel:+15551234567'
    },
    {
      icon: 'envelope',
      title: 'Email Us',
      details: ['info@furni.com', 'support@furni.com'],
      link: 'mailto:info@furni.com'
    },
    {
      icon: 'clock',
      title: 'Business Hours',
      details: ['Mon-Fri: 9am-6pm', 'Sat: 10am-4pm', 'Sun: Closed'],
      link: '#'
    }
  ];

  return (
    <div id="contact" className="untree_co-section footer-section">
      <div className="container">
        <div className="row mb-5">
          <div className="col-lg-12 text-center">
            <h2 className="section-title">Contact Us</h2>
            <p className="lead mb-0">We'd love to hear from you. Get in touch with any questions.</p>
          </div>
        </div>

        <div className="row">
          {/* Contact Information */}
          <div className="col-lg-4 mb-5 mb-lg-0">
            <div className="contact-info">
              <h4 className="mb-4 text-dark">Get in Touch</h4>
              
              {contactInfo.map((info, index) => (
                <div key={index} className="mb-4">
                  <div className="d-flex align-items-start mb-2">
                    <i className={`fas fa-${info.icon} text-primary mt-1 me-3`} style={{ width: '20px' }}></i>
                    <div>
                      <h5 className="mb-1">{info.title}</h5>
                      {info.details.map((detail, i) => (
                        <p key={i} className="mb-1 text-muted">{detail}</p>
                      ))}
                      {info.link && !info.link.startsWith('#') && (
                        <a href={info.link} className="text-primary small">Contact us →</a>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              <div className="mt-5">
                <h5 className="mb-3">Follow Us</h5>
                <div className="d-flex gap-3">
                  {['facebook-f', 'twitter', 'instagram', 'linkedin-in', 'pinterest'].map((platform) => (
                    <a 
                      key={platform}
                      href="#" 
                      className="btn btn-outline-primary btn-sm rounded-circle"
                      style={{ width: '40px', height: '40px' }}
                    >
                      <i className={`fab fa-${platform}`}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-5">
                <h4 className="mb-4 text-dark">Send us a Message</h4>
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="name" className="form-label">Full Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="email" className="form-label">Email Address *</label>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="phone" className="form-label">Phone Number</label>
                      <input
                        type="tel"
                        className="form-control"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="subject" className="form-label">Subject *</label>
                      <select
                        className="form-select"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Product Questions">Product Questions</option>
                        <option value="Design Consultation">Design Consultation</option>
                        <option value="Order Support">Order Support</option>
                        <option value="Returns & Exchanges">Returns & Exchanges</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="message" className="form-label">Message *</label>
                    <textarea
                      className="form-control"
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell us how we can help you..."
                    ></textarea>
                  </div>

                  <div className="d-grid">
                    <button type="submit" className="btn btn-primary btn-lg">
                      <i className="fas fa-paper-plane me-2"></i>
                      Send Message
                    </button>
                  </div>
                  
                  <p className="text-muted mt-3 small">
                    By submitting this form, you agree to our Privacy Policy. We'll never share your information.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="row mt-5">
          <div className="col-lg-12">
            <div className="bg-light p-4 rounded text-center">
              <h4 className="mb-3">Find Our Showroom</h4>
              <div className="ratio ratio-16x9">
                <div className="bg-secondary d-flex align-items-center justify-content-center text-white">
                  <div>
                    <i className="fas fa-map fa-3x mb-3"></i>
                    <p className="mb-0">Interactive Map Coming Soon</p>
                    <small>123 Furniture Street, New York, NY 10001</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;