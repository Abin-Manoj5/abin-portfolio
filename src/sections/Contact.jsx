import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";

import {
  FiMail,
  FiMapPin,
  FiSend,
  FiGithub,
  FiLinkedin,
  FiArrowUpRight,
  FiCheckCircle,
  FiAlertCircle,
  FiMessageCircle,
} from "react-icons/fi";

import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    if (status.message) {
      setStatus({ type: "", message: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (sending) return;

    setSending(true);
    setStatus({ type: "", message: "" });

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setStatus({
        type: "success",
        message: "Your message has been sent successfully. Thank you for reaching out!",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);

      setStatus({
        type: "error",
        message: "Message could not be sent. Please try again.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="contact-section section" id="contact">

      <div className="contact-glow contact-glow-one"></div>
      <div className="contact-glow contact-glow-two"></div>

      <div className="container">

        {/* HEADING */}

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="contact-label">
            <span></span>
            LET'S CONNECT
            <span></span>
          </span>

          <h2>
            Let's Build Something
            <span> Great Together.</span>
          </h2>

          <p>
            Have a project idea, opportunity, or just want to connect?
            I'd love to hear from you.
          </p>
        </motion.div>

        <div className="contact-layout">

          {/* LEFT INFORMATION */}

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <div className="contact-info-top">

              <span className="availability">
                <span className="availability-dot"></span>
                AVAILABLE FOR OPPORTUNITIES
              </span>

              <h3>
                Let's turn your <span>ideas</span> into reality.
              </h3>

              <p>
                I'm interested in development opportunities,
                collaborations, and projects where I can learn,
                contribute, and grow.
              </p>

            </div>

            {/* CONTACT DETAILS */}

            <div className="contact-details">

              <a
                href="mailto:abinmanojappu@gmail.com"
                className="contact-detail"
              >
                <div className="contact-detail-icon">
                  <FiMail />
                </div>

                <div>
                  <small>EMAIL ME</small>
                  <h4>abinmanojappu@gmail.com</h4>
                </div>

                <FiArrowUpRight className="contact-arrow" />
              </a>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <FiMapPin />
                </div>

                <div>
                  <small>LOCATION</small>
                  <h4>Kochi, Kerala, India</h4>
                </div>
              </div>

            </div>

            {/* SOCIAL LINKS */}

            <div className="contact-socials">

              <span>CONNECT WITH ME</span>

              <div>
                <a
                  href="https://github.com/Abin-Manoj5"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <FiGithub />
                </a>

                <a
                  href="https://linkedin.com/in/abin-manoj-1170b233a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <FiLinkedin />
                </a>
              </div>

            </div>

            <div className="contact-side-footer">
              <FiMessageCircle />
              <span>Usually happy to connect and collaborate.</span>
            </div>

          </motion.div>

          {/* CONTACT FORM */}

          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <div className="form-heading">

              <span>01 / SEND A MESSAGE</span>

              <h3>Let's Talk<span>.</span></h3>

              <p>
                Fill out the form and I'll get back to you.
              </p>

            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-row">

                <div className="form-group">
                  <label htmlFor="contact-name">Your Name</label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    disabled={sending}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">Your Email</label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    maxLength={150}
                    disabled={sending}
                  />
                </div>

              </div>

              <div className="form-group">

                <label htmlFor="contact-subject">Subject</label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="What is this about?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  maxLength={150}
                  disabled={sending}
                />

              </div>

              <div className="form-group">

                <label htmlFor="contact-message">Your Message</label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  maxLength={3000}
                  disabled={sending}
                ></textarea>

              </div>

              {/* STATUS MESSAGE */}

              <AnimatePresence mode="wait">
                {status.message && (
                  <motion.div
                    className={`contact-status ${status.type}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    role="status"
                  >
                    {status.type === "success" ? (
                      <FiCheckCircle />
                    ) : (
                      <FiAlertCircle />
                    )}

                    <span>{status.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* SUBMIT */}

              <motion.button
                type="submit"
                className="contact-submit"
                disabled={sending}
                whileHover={!sending ? { y: -3 } : {}}
                whileTap={!sending ? { scale: 0.98 } : {}}
              >
                {sending ? (
                  <>
                    Sending Message
                    <span className="submit-spinner"></span>
                  </>
                ) : (
                  <>
                    Send Message
                    <FiSend />
                  </>
                )}
              </motion.button>

              <p className="form-privacy">
                <span></span>
                Your information is only used to respond to your message.
              </p>

            </form>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Contact;