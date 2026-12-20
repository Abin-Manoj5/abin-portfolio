import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FiArrowLeft,
  FiArrowUpRight,
  FiGithub,
  FiExternalLink,
  FiCode,
} from "react-icons/fi";

import projects from "../data/projects";
import "./AllProjects.css";

const filters = ["All", "Frontend", "Full Stack"];

function AllProjects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.type === activeFilter
        );

  return (
    <section className="all-projects-section">

      <div className="container">

        {/* Back Navigation */}

        <Link to="/#projects" className="all-projects-back">
          <FiArrowLeft />
          Back to Portfolio
        </Link>

        {/* Heading */}

        <motion.div
          className="all-projects-heading"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="all-projects-eyebrow">
            MY WORK & CREATIONS
          </span>

          <h1>
            Explore All{" "}
            <span className="gradient-text">Projects.</span>
          </h1>

          <p>
            A collection of my development projects,
            experiments and creative ideas.
          </p>
        </motion.div>

        {/* Filters */}

        <div className="all-projects-filters">

          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              className={
                activeFilter === filter ? "active" : ""
              }
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}

        </div>

        {/* Project Grid */}

        <motion.div
          layout
          className="all-projects-grid"
        >

          {filteredProjects.map((project, index) => (

            <motion.article
              layout
              key={project.id}
              className="all-project-card"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
              }}
            >

              <div className="all-project-image">

                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  loading="lazy"
                />

                <span className="all-project-category">
                  <FiCode />
                  {project.category}
                </span>

                <Link
                  to={`/projects/${project.id}`}
                  className="all-project-overlay"
                  aria-label={`View ${project.title}`}
                >
                  <FiArrowUpRight />
                </Link>

              </div>

              <div className="all-project-content">

                <div className="all-project-title">
                  <h2>{project.title}</h2>

                  <span>
                    {String(projects.indexOf(project) + 1).padStart(2, "0")}
                  </span>
                </div>

                <p>{project.description}</p>

                <div className="all-project-technologies">

                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}

                </div>

                <div className="all-project-actions">

                  <Link
                    to={`/projects/${project.id}`}
                    className="all-project-details"
                  >
                    View Details
                    <FiArrowUpRight />
                  </Link>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub repository"
                    >
                      <FiGithub />
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Live project"
                    >
                      <FiExternalLink />
                    </a>
                  )}

                </div>

              </div>

            </motion.article>

          ))}

        </motion.div>

        {filteredProjects.length === 0 && (
          <p className="all-projects-empty">
            No projects found.
          </p>
        )}

      </div>

    </section>
  );
}

export default AllProjects;