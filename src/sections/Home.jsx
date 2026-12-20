import { motion, useReducedMotion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FiDownload,
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiCode
} from "react-icons/fi";

import "./Home.css";

function Home() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="hero-section" id="home">
      <div className="hero-container">

        <motion.div
          className="hero-content"
          initial={shouldReduceMotion ? false : { opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >

          <div className="availability">
            <span className="status-dot"></span>
            Available for Opportunities
          </div>

          <p className="hero-intro">HELLO, I'M</p>

          <h1>
            Abin <span className="gradient-text">Manoj</span>
          </h1>

          <h2 className="hero-role">
            I'm a{" "}
            <TypeAnimation
              sequence={[
                "Python Developer",
                2000,
                "Full Stack Developer",
                2000,
                "React Developer",
                2000,
                "Tech Enthusiast",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </h2>

          <p className="hero-description">
            A 2026 BCA graduate passionate about building modern,
            responsive and user-friendly web applications.
            Currently improving my Python Full Stack Development
            skills and exploring modern frontend technologies.
            I enjoy solving problems, learning new technologies,
            and turning creative ideas into practical digital solutions.
          </p>

          <div className="hero-buttons">

            <a href="/resume.pdf" download className="primary-button">
              Download Resume <FiDownload />
            </a>

            <a href="#projects" className="secondary-button">
              Explore Projects <FiArrowUpRight />
            </a>

          </div>

          <div className="hero-socials">

            <a
              href="https://github.com/Abin-Manoj5"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>

            <a
              href="https://linkedin.com/in/abin-manoj-1170b233a/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>

            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FiInstagram />
            </a>

          </div>

        </motion.div>

        <motion.div
          className="hero-image-container"
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        >

          <div className="hero-glow"></div>

          <div className="hero-image-wrapper">
            <img
              src="/new.jpeg"
              alt="Abin Manoj"
              className="hero-image"
              width="500"
              height="500"
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <motion.div
            className="floating-card floating-card-one"
            animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <FiCode />
            <span>Clean Code</span>
          </motion.div>

          <motion.div
            className="floating-card floating-card-two"
            animate={shouldReduceMotion ? undefined : { y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <span className="floating-dot"></span>
            <span>Creative Developer</span>
          </motion.div>

        </motion.div>

      </div>

      <div className="hero-scroll">
        <span></span>
        Scroll to explore
      </div>

    </section>
  );
}

export default Home;