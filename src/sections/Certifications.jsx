import { useRef, useState } from "react";
import { motion } from "framer-motion";
import certificates from "../data/certificates";

import {
  FiAward,
  FiCalendar,
  FiArrowUpRight,
  FiExternalLink,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import "./Certifications.css";

function Certifications() {
  const sliderRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Scroll certificates
  const scrollCertificates = (direction) => {
    if (!sliderRef.current) return;

    const slider = sliderRef.current;
    const card = slider.querySelector(".cert-card");

    if (!card) return;

    const gap = 25;
    const scrollAmount = card.offsetWidth + gap;

    slider.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  // Update active pagination
  const handleScroll = () => {
    if (!sliderRef.current) return;

    const slider = sliderRef.current;
    const card = slider.querySelector(".cert-card");

    if (!card) return;

    const gap = 25;
    const cardWidth = card.offsetWidth + gap;

    const index = Math.round(slider.scrollLeft / cardWidth);

    setActiveIndex(
      Math.min(index, certificates.length - 1)
    );
  };

  // Navigate using pagination dots
  const goToCertificate = (index) => {
    if (!sliderRef.current) return;

    const slider = sliderRef.current;
    const card = slider.querySelector(".cert-card");

    if (!card) return;

    const gap = 25;

    slider.scrollTo({
      left: index * (card.offsetWidth + gap),
      behavior: "smooth",
    });

    setActiveIndex(index);
  };

  return (
    <section className="cert-section section" id="certifications">

      <div className="cert-bg-glow"></div>

      <div className="container">

        {/* Heading */}

        <motion.div
          className="cert-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >

          <span className="cert-eyebrow">
            <span></span>
            MILESTONES & RECOGNITION
            <span></span>
          </span>

          <h2>
            Certifications{" "}
            <span className="gradient-text">
              & Achievements.
            </span>
          </h2>

          <p>
            Every certification represents a step forward in my
            learning and professional development.
          </p>

        </motion.div>

        {/* Certificate Carousel */}

        <div className="cert-carousel-wrapper">

          <div
            className="cert-grid"
            ref={sliderRef}
            onScroll={handleScroll}
          >

            {certificates.map((cert, index) => (

              <motion.article
                className={`cert-card ${cert.accent}`}
                key={cert.id}

                initial={{
                  opacity: 0,
                  y: 40,
                }}

                whileInView={{
                  opacity: 1,
                  y: 0,
                }}

                viewport={{
                  once: true,
                  amount: 0.15,
                }}

                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                }}

                whileHover={{ y: -4 }}

              >

                {/* Card Header */}

                <div className="cert-card-top">

                  <span className="cert-category">
                    {cert.category}
                  </span>

                  <span className="cert-id">
                    /{cert.id}
                  </span>

                </div>

                {/* Certificate Image */}

                <div className="cert-image-wrapper">

                  <div className="cert-image-overlay">
                    <FiExternalLink />
                    <span>Certificate Preview</span>
                  </div>

                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate from ${cert.organization}`}
                    className="cert-image"
                    loading="lazy"
                  />

                </div>

                {/* Certificate Information */}

                <div className="cert-content">

                  <div className="cert-icon">
                    <FiAward />
                  </div>

                  <h3>{cert.title}</h3>

                  <h4>{cert.organization}</h4>

                  <p className="cert-description">
                    {cert.description}
                  </p>

                  {/* Duration */}

                  <div className="cert-meta">
                    <span>
                      <FiCalendar />
                      {cert.duration}
                    </span>
                  </div>

                  {/* Technologies */}

                  <div className="cert-technologies">

                    {cert.technologies.map((tech) => (
                      <span key={tech}>
                        {tech}
                      </span>
                    ))}

                  </div>

                  {/* View Certificate */}

                  <a
                    href={cert.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-view"
                  >
                    View Certificate
                    <FiArrowUpRight />
                  </a>

                </div>

                <div className="cert-decoration"></div>

              </motion.article>

            ))}

          </div>

          {/* Carousel Controls */}

          <div className="cert-controls">

            <button
              className="cert-arrow"
              onClick={() => scrollCertificates("left")}
              aria-label="Previous certificates"
              disabled={activeIndex === 0}
            >
              <FiChevronLeft />
            </button>

            {/* Pagination */}

            <div className="cert-pagination">

              {certificates.map((cert, index) => (

                <button
                  key={cert.id}
                  className={`cert-dot ${
                    activeIndex === index ? "active" : ""
                  }`}
                  onClick={() => goToCertificate(index)}
                  aria-label={`Go to certificate ${index + 1}`}
                />

              ))}

            </div>

            <button
              className="cert-arrow"
              onClick={() => scrollCertificates("right")}
              aria-label="Next certificates"
              disabled={activeIndex === certificates.length - 1}
            >
              <FiChevronRight />
            </button>

          </div>

          <p className="cert-scroll-hint">
            <FiArrowUpRight />
            Explore my certifications
          </p>

        </div>

        {/* Footer */}

        <motion.div
          className="cert-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >

          <div className="cert-footer-line"></div>

          <span>
            MORE LEARNING. MORE MILESTONES.
          </span>

          <div className="cert-footer-line"></div>

        </motion.div>

      </div>

    </section>
  );
}

export default Certifications;