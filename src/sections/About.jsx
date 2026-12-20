import { motion } from "framer-motion";
import { FiUser, FiBookOpen, FiBriefcase, FiMapPin } from "react-icons/fi";
import "./About.css";

const headingVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const imageVariants = {
  hidden: { opacity: 0, x: -60, scale: 0.95 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};

const contentVariants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, delay: 0.15 },
  },
};

const detailsContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.3,
    },
  },
};

const detailVariants = {
  hidden: { opacity: 0, y: 25, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

function About() {
  const details = [
    {
      icon: <FiBookOpen />,
      title: "Education",
      value: "BCA Graduate – 2026",
    },
    {
      icon: <FiBriefcase />,
      title: "Currently",
      value: "Python Full Stack Intern",
    },
    {
      icon: <FiMapPin />,
      title: "Location",
      value: "Kochi, Kerala",
    },
    {
      icon: <FiUser />,
      title: "Career Interest",
      value: "Full Stack Development",
    },
  ];

  return (
    <section className="about-section section" id="about">
      <div className="container">

        {/* Heading */}
        <motion.div
  className="about-heading"
  initial={{ opacity: 1, y: 0 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5 }}
>
          <p className="section-label">GET TO KNOW ME</p>

          <h2 className="section-heading">
            About <span className="gradient-text">Me</span>
          </h2>

          <p className="section-subtitle">
            A little introduction about my background, journey and passion.
          </p>
        </motion.div>

        <div className="about-container">

          {/* Image */}
          <motion.div
            className="about-image"
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <img src="/contact.jpeg" alt="Abin Manoj" />
            <div className="about-image-decoration"></div>
          </motion.div>

          {/* Content */}
          <motion.div
            className="about-content"
            variants={contentVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3>
              Building my journey in{" "}
              <span className="gradient-text">Technology</span>
            </h3>

            <p>
  I'm Abin Manoj, a 2026 BCA graduate with a strong interest
  in software development, technology and creating meaningful
  digital experiences.
</p>

<p>
  Currently, I'm pursuing my Python Full Stack development
  journey as an intern at Spectrum Softtech Solutions,
  strengthening my programming knowledge and gaining
  practical development experience.
</p>

<p>
  I enjoy exploring new technologies, solving problems and
  building responsive, user-friendly applications. I'm always
  eager to learn, take on new challenges and turn creative
  ideas into reality. My goal is to become a skilled Full
  Stack Developer.
</p>
            {/* Staggered detail cards */}
            <motion.div
              className="about-details"
              variants={detailsContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
            >
              {details.map((item, index) => (
                <motion.div
                  className="about-detail-card"
                  key={index}
                  variants={detailVariants}
                  whileHover={{
                    y: -6,
                    scale: 1.02,
                    transition: { duration: 0.25 },
                  }}
                >
                  <div className="detail-icon">{item.icon}</div>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default About;