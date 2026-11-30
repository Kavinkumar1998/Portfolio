import React, { useRef, useState } from 'react';
import './Contact.css';
import emailjs from '@emailjs/browser';
import Icon from '../Common/Icons';

const Contact = () => {
  const form = useRef();
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);
    setError(false);

    // Keep existing emailjs service & template credentials intact
    emailjs.sendForm('service_wis9j97', 'template_usk6cbg', form.current, '3J9Wi3u0KPiKoU-FK')
      .then((result) => {
        setSending(false);
        setDone(true);
        form.current.reset();
      }, (err) => {
        setSending(false);
        setError(true);
        console.error(err.text);
      });
  };

  return (
    <section className="section-wrapper contact-section" id="Contact">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-index">06</span>
          <h2 className="section-title">Contact</h2>
          <p className="section-subtitle">
            Have a project, engineering role, or technical question? Send a message or reach out directly.
          </p>
        </div>

        {/* 2-column layout */}
        <div className="contact-main-grid">
          {/* Left Column: Direct Info & Socials */}
          <div className="contact-info-col">
            <h3 className="contact-lead-text">
              Let's connect and discuss building scalable systems.
            </h3>
            <p className="contact-sub-text">
              I am open to engineering opportunities, technical collaborations, and discussing full-stack .NET and autonomous AI architectures.
            </p>

            <div className="contact-channels-list">
              <div className="contact-channel-item">
                <div className="channel-icon-box">
                  <Icon name="mail" size={18} color="var(--color-accent)" />
                </div>
                <div className="channel-meta">
                  <span className="channel-label font-mono">Email</span>
                  <a href="mailto:kavinkumar1998dev@gmail.com" className="channel-val">
                    kavinajith412@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-channel-item">
                <div className="channel-icon-box">
                  <Icon name="mappin" size={18} color="var(--color-accent)" />
                </div>
                <div className="channel-meta">
                  <span className="channel-label font-mono">Location</span>
                  <span className="channel-val">Dindigul / Chennai, Tamil Nadu, India</span>
                </div>
              </div>
            </div>

            <div className="contact-socials-group">
              <span className="channel-label font-mono">Online Profiles</span>
              <div className="contact-social-buttons">
                <a
                  href="https://github.com/Kavinkumar1998"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill-btn"
                  title="GitHub Profile"
                >
                  <Icon name="github" size={17} />
                  <span>GitHub</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/kavinkumar-dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill-btn"
                  title="LinkedIn Profile"
                >
                  <Icon name="linkedin" size={17} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="contact-form-col">
            <div className="contact-form-panel">
              <form ref={form} onSubmit={sendEmail} className="contact-form-element">
                <div className="form-field-group">
                  <label className="form-field-label font-mono" htmlFor="user_name">Name</label>
                  <input
                    id="user_name"
                    type="text"
                    name="user_name"
                    className="form-input"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div className="form-field-group">
                  <label className="form-field-label font-mono" htmlFor="user_email">Email</label>
                  <input
                    id="user_email"
                    type="email"
                    name="user_email"
                    className="form-input"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="form-field-group">
                  <label className="form-field-label font-mono" htmlFor="user_message">Message</label>
                  <textarea
                    id="user_message"
                    name="message"
                    className="form-textarea"
                    placeholder="Project details or message..."
                    rows="4"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary form-submit-btn"
                  disabled={sending}
                >
                  <Icon name="send" size={16} />
                  <span>{sending ? 'Sending...' : 'Send Message'}</span>
                </button>

                {done && (
                  <div className="form-status-alert success font-mono">
                    <Icon name="check" size={15} color="#10b981" />
                    <span>Message sent successfully! I will respond promptly.</span>
                  </div>
                )}

                {error && (
                  <div className="form-status-alert error font-mono">
                    <span>Failed to send message. Please reach out directly via email.</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
