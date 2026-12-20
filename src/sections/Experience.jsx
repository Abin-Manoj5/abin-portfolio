import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
} from "framer-motion";

import {
  FiBriefcase,
  FiBookOpen,
  FiAward,
  FiMapPin,
  FiCalendar,
  FiArrowRight,
} from "react-icons/fi";

import "./Experience.css";

const journey = [
  {
    type: "experience",
    category: "PROFESSIONAL EXPERIENCE",
    title: "Python Full Stack Intern",
    organization: "Spectrum Softtech Solutions",
    period: "Current",
    location: "Kochi, Kerala",
    description:
      "Developing practical Python programming and full-stack development skills through internship training and hands-on learning.",
    icon: <FiBriefcase />,
    number: "01",
    tags: ["Python", "Web Development", "Full Stack"],
    current: true,
  },
  {
    type: "education",
    category: "EDUCATION",
    title: "Bachelor of Computer Applications",
    organization: "Krupandhi Group of Institutions",
    period: "Graduated 2026",
    location: "Bangalore",
    description:
      "Completed my undergraduate degree in Computer Applications, building a foundation in programming, computer science and software development.",
    icon: <FiBookOpen />,
    number: "02",
    tags: ["Computer Applications", "Programming"],
  },
];

function Experience() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 70%", "end 70%"],
  });

  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <section
      className="journey-section section"
      id="experience"
      ref={sectionRef}
    >
      <div className="journey-decoration journey-decoration-one"></div>
      <div className="journey-decoration journey-decoration-two"></div>

      <div className="container">

        {/* Heading */}

        <motion.div
          className="journey-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <span className="journey-eyebrow">
            <span></span>
            MY PROFESSIONAL PATH
            <span></span>
          </span>

          <h2>
            The Journey <span className="gradient-text">So Far.</span>
          </h2>

          <p>
            Every experience and learning opportunity is another
            step towards becoming a better developer.
          </p>
        </motion.div>

        {/* Timeline */}

        <div className="journey-timeline">

          <div className="timeline-line"></div>

          <motion.div
            className="timeline-progress"
            style={{ scaleY: lineProgress }}
          />

          {journey.map((item, index) => (
            <motion.div
              className={`journey-item journey-${item.type}`}
              key={item.number}
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -70 : 70,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
            >

              {/* Timeline Marker */}

              <div className={`timeline-marker ${item.current ? "marker-current" : ""}`}>
                <span>{item.icon}</span>
                {item.current && <span className="marker-pulse"></span>}
              </div>

              {/* Card */}

              <motion.div
                className="journey-card"
                whileHover={{
                  y: -9,
                  scale: 1.015,
                }}
                transition={{
                  duration: 0.3,
                }}
              >

                <div className="journey-card-top">

                  <span className="journey-category">
                    {item.category}
                  </span>

                  <span className="journey-number">
                    {item.number}
                  </span>

                </div>

                {item.current && (
                  <div className="journey-current-badge">
                    <span></span>
                    CURRENT POSITION
                  </div>
                )}

                <h3>{item.title}</h3>

                <h4>{item.organization}</h4>

                <div className="journey-meta">

                  <span>
                    <FiCalendar />
                    {item.period}
                  </span>

                  <span>
                    <FiMapPin />
                    {item.location}
                  </span>

                </div>

                <p className="journey-description">
                  {item.description}
                </p>

                <div className="journey-tags">
                  {item.tags.map((tag, tagIndex) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.4 + tagIndex * 0.1,
                      }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                <div className="journey-card-glow"></div>

                <div className="journey-card-arrow">
                  <FiArrowRight />
                </div>

              </motion.div>

            </motion.div>
          ))}

        </div>

        {/* Ending */}

        <motion.div
          className="journey-ending"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <div className="journey-ending-icon">
            <FiAward />
          </div>

          <div>
            <h3>The Journey Continues</h3>
            <p>
              Learning, experimenting and building something better
              every day.
            </p>
          </div>

          <div className="journey-ending-arrow">
            <FiArrowRight />
          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Experience;