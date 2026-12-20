import { motion } from "framer-motion";

import {
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiArrowUp,
  FiArrowUpRight,
  FiHeart,
  FiCode,
} from "react-icons/fi";

import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: "Home", href: "#home", number: "01" },
    { name: "About", href: "#about", number: "02" },
    { name: "Skills", href: "#skills", number: "03" },
    { name: "Experience", href: "#experience", number: "04" },
    { name: "Projects", href: "#projects", number: "05" },
    { name: "Contact", href: "#contact", number: "06" },
  ];

  const socials = [
    {
      name: "GitHub",
      icon: <FiGithub />,
      href: "https://github.com/Abin-Manoj5",
    },
    {
      name: "LinkedIn",
      icon: <FiLinkedin />,
      href: "https://linkedin.com/in/abin-manoj-1170b233a/",
    },
    {
      name: "Instagram",
      icon: <FiInstagram />,
      href: "https://instagram.com/",
    },
  ];

  const scrollToTop = (e) => {
    e.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      {/* BACKGROUND DECORATIONS */}

      <div className="footer-glow footer-glow-one"></div>
      <div className="footer-glow footer-glow-two"></div>

      <div className="container">

        {/* TOP CTA */}

        <motion.div
          className="footer-cta"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="footer-cta-label">
              HAVE A PROJECT IN MIND?
            </span>

            <h2>
              Let's create something
              <span> extraordinary.</span>
            </h2>
          </div>

          <motion.a
            href="#contact"
            className="footer-cta-button"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            Start a Conversation
            <FiArrowUpRight />
          </motion.a>
        </motion.div>

        <div className="footer-divider"></div>

        {/* MAIN FOOTER */}

        <div className="footer-main">

          {/* BRAND */}

          <motion.div
            className="footer-brand"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <a href="#home" className="footer-logo">
              Abin<span>.</span>
            </a>

            <span className="footer-role">
              PYTHON FULL STACK DEVELOPER
            </span>

            <p>
              Building digital experiences through creativity,
              technology, and continuous learning.
            </p>

            <span className="footer-status">
              <span></span>
              Open to opportunities
            </span>

          </motion.div>

          {/* NAVIGATION */}

          <motion.div
            className="footer-navigation"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >

            <h4>Explore</h4>

            <div className="footer-links">

              {footerLinks.map((link) => (
                <a href={link.href} key={link.name}>

                  <span className="footer-link-number">
                    {link.number}
                  </span>

                  <span>{link.name}</span>

                  <FiArrowUpRight className="footer-link-icon" />

                </a>
              ))}

            </div>

          </motion.div>

          {/* CONNECT */}

          <motion.div
            className="footer-connect"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >

            <h4>Let's Connect</h4>

            <p>
              Have an idea or opportunity?
              Let's make something meaningful.
            </p>

            <a href="#contact" className="footer-contact-link">
              Get in touch
              <FiArrowUpRight />
            </a>

            <span className="footer-social-label">
              FIND ME ONLINE
            </span>

            <div className="footer-socials">

              {socials.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  whileHover={{ y: -6, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.icon}
                </motion.a>
              ))}

            </div>

          </motion.div>

        </div>

        {/* LARGE BRAND TEXT */}

        <div className="footer-watermark">
          ABIN MANOJ<span>.</span>
        </div>

        {/* BOTTOM */}

        <div className="footer-bottom">

          <p>
            © {currentYear} <span>Abin Manoj</span>.
            All rights reserved.
          </p>

          <p className="footer-built">
            <FiCode />
            Designed & Built with
            <FiHeart className="footer-heart" />
          </p>

          <a
            href="#home"
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            <FiArrowUp />
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;