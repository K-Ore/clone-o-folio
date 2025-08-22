import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import ShinyText from '../components/common/ShinyText';
import '../components/styles/Contact.css';


const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setSubmitStatus('success');
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="portfolio-container">
      <section className="page-header">
        <div className="page-hero">
          <h1 className="page-title">
            <ShinyText text="Get In Touch" speed={4} />
          </h1>
          <p className="page-subtitle">
            <ShinyText 
              text="Ready to bring your ideas to life? Let's connect and create something amazing together."
              speed={2}
            />
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-content-centered">
          <div className="contact-form">
            <GlassCard className="contact-form-card">
              <div className="card-header">
                <Send className="card-icon" />
                <h3>
                  <ShinyText text="Send Message" speed={3} />
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="contact-form-content">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="What's this about?"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="form-textarea"
                    placeholder="Tell me about your project or just say hello..."
                    rows="6"
                    required
                  ></textarea>
                </div>

                {submitStatus && (
                  <div className={`submit-status ${submitStatus}`}>
                    {submitStatus === 'success' ? (
                      <>
                        <CheckCircle size={20} />
                        <span>
                            Message sent successfully! I'll get back to you soon.
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertCircle size={20} />
                        <span>
                            Failed to send message. Please try again or contact me directly.
                        </span>
                      </>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  className="submit-button shiny-project-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="loading-spinner"></div>
                      <span>
                        Sending...
                      </span>
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      <span>
                        Send Message
                      </span>
                    </>
                  )}
                </button>
              </form>
            </GlassCard>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
