import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useLayoutEffect } from "react";

import {
  FiArrowLeft,
  FiArrowUpRight,
  FiExternalLink,
  FiGithub,
  FiLayers,
  FiCheckCircle,
  FiCode,
} from "react-icons/fi";

import projects from "../data/projects";
import "./ProjectDetails.css";

function ProjectDetails() {
  // Get project ID from the URL
  const { id } = useParams();

  // Scroll to the top whenever the project ID changes
  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [id]);

  const project = projects.find((item) => item.id === id);

  if (!project) {
    return (
      <div className="project-not-found">
        <h2>Project Not Found</h2>
        <p>The project you're looking for doesn't exist.</p>
        <Link to="/#projects">
          <FiArrowLeft /> Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="project-details-page">

      {/* Background Decorations */}
      <div className="details-glow details-glow-one"></div>
      <div className="details-glow details-glow-two"></div>

      <div className="project-details-wrapper">

        {/* Back Navigation */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/#projects" className="project-back-link">
            <FiArrowLeft />
            <span>Back to Projects</span>
          </Link>
        </motion.div>

        {/* Project Header */}
        <motion.div
          className="project-details-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="details-eyebrow">
            <FiCode />
            PROJECT SHOWCASE
          </span>

          <span className="project-category">
            {project.category}
          </span>

          <h1>
            {project.title}
            <span className="details-title-dot">.</span>
          </h1>

          <p>{project.description}</p>
        </motion.div>

        {/* Project Image */}
        <motion.div
          className="project-preview-section"
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="project-preview-top">
            <div className="preview-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <span>PROJECT PREVIEW</span>

            <FiLayers />
          </div>

          <div className="project-details-image">
            <img
              src={project.image}
              alt={`${project.title} preview`}
            />
          </div>

          <div className="preview-caption">
            <span>{project.title}</span>
            <span>01 / PROJECT</span>
          </div>
        </motion.div>

        {/* Project Information */}
        <div className="project-information-grid">

          {/* Overview */}
          <motion.section
            className="details-overview details-panel"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="details-section-heading">
              <span className="details-section-number">01</span>

              <div>
                <span className="details-small-label">
                  INTRODUCTION
                </span>

                <h2>Project Overview</h2>
              </div>
            </div>

            <p>{project.description}</p>
          </motion.section>

          {/* Technologies */}
          <motion.section
            className="details-technologies details-panel"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="details-section-heading">
              <span className="details-section-number">02</span>

              <div>
                <span className="details-small-label">
                  DEVELOPMENT STACK
                </span>

                <h2>Technologies Used</h2>
              </div>
            </div>

            <div className="project-tech-list">
              {project.technologies.map((technology, index) => (
                <motion.span
                  key={technology}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.07,
                  }}
                  whileHover={{ y: -5 }}
                >
                  <FiCode />
                  {technology}
                </motion.span>
              ))}
            </div>
          </motion.section>

        </div>

        {/* Features */}
        <motion.section
          className="project-features-section"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
        >
          <div className="details-section-heading">
            <span className="details-section-number">03</span>

            <div>
              <span className="details-small-label">
                WHAT IT OFFERS
              </span>

              <h2>Key Features</h2>
            </div>
          </div>

          <div className="project-features-grid">
            {project.features.map((feature, index) => (
              <motion.div
                className="project-feature-card"
                key={feature}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -7 }}
              >
                <div className="feature-card-top">
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <FiCheckCircle />
                </div>

                <h3>{feature}</h3>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Project Links */}
        {(project.github || project.live) && (
          <motion.section
            className="project-links-section"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="project-links-content">
              <span className="details-small-label">
                EXPLORE THE PROJECT
              </span>

              <h2>Want to see it in action?</h2>

              <p>
                Explore the project and discover more about its
                implementation.
              </p>
            </div>

            <div className="project-details-buttons">

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="details-github-button"
                >
                  <FiGithub />
                  GitHub
                  <FiArrowUpRight />
                </a>
              )}

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="details-live-button"
                >
                  <FiExternalLink />
                  Live Demo
                  <FiArrowUpRight />
                </a>
              )}

            </div>
          </motion.section>
        )}

        {/* Bottom Navigation */}
        <div className="project-details-bottom">
          <Link to="/#projects">
            <FiArrowLeft />
            Explore More Projects
          </Link>

          <span>DESIGNED & DEVELOPED BY ABIN MANOJ</span>
        </div>

      </div>
    </div>
  );
}

export default ProjectDetails;