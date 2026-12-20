import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  FiGithub,
  FiExternalLink,
  FiArrowUpRight,
  FiLayers,
  FiCode,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import "./Projects.css";

const projects = [
  {
    id: 1,
    title: "Smart AI Trip Planner",
    category: "Full Stack",
    description:
      "An intelligent travel planning application designed to help users discover destinations and organize personalized trips.",
    technologies: ["React", "JavaScript", "Python"],
    image: "/projects/trip planner.png",
    github: "#",
    demo: "#",
    featured: true,
    detailId: "smart-ai-trip-planner",
  },
  {
    id: 2,
    title: "Personal Portfolio",
    category: "Frontend",
    description:
      "A modern personal portfolio showcasing my technical skills, professional journey, projects and achievements.",
    technologies: ["React", "CSS", "Framer Motion"],
    image: "/projects/portfolio.png",
    github: "#",
    demo: "#",
    featured: false,
    detailId: "personal-portfolio",
  },
  {
    id: 3,
    title: "Explore Kerala Travels",
    category: "Frontend",
    description:
      "A travel website showcasing the beauty of Kerala through tourist destinations, travel packages and detailed destination information.",
    technologies: ["React", "JavaScript", "CSS", "React Router"],
    image: "/projects/explore-kerala.png",
    github: "https://github.com/Abin-Manoj5/explore-kerala-travels",
    demo: "#",
    featured: false,
    detailId: "explore-kerala-travels",
  },
  {
    id: 4,
    title: "Personal Portfolio – HTML",
    category: "Frontend",
    description:
      "My earlier personal portfolio website, developed using traditional frontend technologies to showcase my skills, projects and web development journey.",
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    image: "/projects/old-portfolio.png",
    github: "https://github.com/Abin-Manoj5/abin-manoj5.github.io",
    demo: "#",
    featured: false,
    detailId: "old-html-portfolio",
  },
];

const filters = ["All", "Frontend", "Full Stack"];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);

  const sliderRef = useRef(null);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  // Reset carousel when filter changes
  useEffect(() => {
    setActiveIndex(0);

    if (sliderRef.current) {
      sliderRef.current.scrollTo({
        left: 0,
        behavior: "auto",
      });
    }
  }, [activeFilter]);

  // Scroll to a particular project
  const goToProject = (index) => {
    if (!sliderRef.current) return;

    const cards =
      sliderRef.current.querySelectorAll(".project-card");

    const card = cards[index];

    if (!card) return;

    sliderRef.current.scrollTo({
      left: card.offsetLeft - cards[0].offsetLeft,
      behavior: "smooth",
    });

    setActiveIndex(index);
  };

  // Previous / Next navigation
  const scrollProjects = (direction) => {
    const nextIndex =
      direction === "right"
        ? Math.min(activeIndex + 1, filteredProjects.length - 1)
        : Math.max(activeIndex - 1, 0);

    goToProject(nextIndex);
  };

  // Update active pagination dot while scrolling
  const handleScroll = () => {
    if (!sliderRef.current) return;

    const cards =
      sliderRef.current.querySelectorAll(".project-card");

    if (!cards.length) return;

    const sliderLeft = sliderRef.current.scrollLeft;

    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, index) => {
      const distance = Math.abs(
        card.offsetLeft - cards[0].offsetLeft - sliderLeft
      );

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex((previous) =>
      previous === closestIndex ? previous : closestIndex
    );
  };

  return (
    <section className="projects-section section" id="projects">

      <div className="projects-glow projects-glow-one"></div>
      <div className="projects-glow projects-glow-two"></div>

      <div className="container">

        {/* Heading */}

        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="projects-eyebrow">
            <span></span>
            MY CREATIVE JOURNEY
            <span></span>
          </span>

          <h2>
            Things I've <span className="gradient-text">Built.</span>
          </h2>

          <p>
            Turning ideas into meaningful digital experiences
            through creativity, technology and continuous learning.
          </p>
        </motion.div>

        {/* Toolbar */}

        <div className="project-toolbar">

          <div className="project-count">
            <div className="project-count-icon">
              <FiLayers />
            </div>

            <div>
              <strong>
                {String(filteredProjects.length).padStart(2, "0")}
              </strong>

              <span>PROJECTS</span>
            </div>
          </div>

          <div className="project-filters">

            {filters.map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? "active" : ""}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}

                {activeFilter === filter && (
                  <motion.span
                    className="filter-indicator"
                    layoutId="filter-indicator"
                  />
                )}
              </button>
            ))}

          </div>

        </div>

        {/* Project Carousel */}

        <div className="projects-carousel-wrapper">

          <motion.div
            layout
            className="projects-grid"
            ref={sliderRef}
            onScroll={handleScroll}
          >

            <AnimatePresence mode="popLayout">

              {filteredProjects.map((project, index) => (

                <motion.article
                  layout
                  key={project.id}
                  className={`project-card ${
                    project.featured ? "featured-project" : ""
                  }`}
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                  }}
                  whileHover={{ y: -4 }}
                >

                  {/* Image */}

                  <div className="project-image">

                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      decoding="async"
                    />

                    <div className="project-image-shade"></div>

                    <span className="project-category">
                      <FiCode />
                      {project.category}
                    </span>

                    {project.featured && (
                      <span className="featured-label">
                        FEATURED PROJECT
                      </span>
                    )}

                    <Link
  to={`/projects/${project.detailId}`}
  className="project-image-overlay"
  aria-label={`Explore ${project.title}`}
>
  <div className="project-preview-icon">
    <FiArrowUpRight />
  </div>

  <span>EXPLORE PROJECT</span>
</Link>

                  </div>

                  {/* Content */}

                  <div className="project-content">

                    <div className="project-title-row">

                      <h3>{project.title}</h3>

                      <span className="project-number">
                        {String(project.id).padStart(2, "0")}
                      </span>

                    </div>

                    <p>{project.description}</p>

                    {/* Technologies */}

                    <div className="project-technologies">

                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}

                    </div>

                    {/* Actions */}

                    <div className="project-actions">

                      <div className="project-main-actions">

                        {project.github !== "#" ? (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="project-github"
                          >
                            <FiGithub />
                            GitHub
                          </a>
                        ) : (
                          <span className="project-disabled">
                            <FiGithub />
                            Coming Soon
                          </span>
                        )}

                        {project.demo !== "#" ? (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="project-demo"
                          >
                            Live Demo
                            <FiExternalLink />
                          </a>
                        ) : (
                          <span className="project-disabled">
                            <FiExternalLink />
                            Coming Soon
                          </span>
                        )}

                      </div>

                      <Link
                        to={`/projects/${project.detailId}`}
                        className="project-details-link"
                        aria-label={`View details for ${project.title}`}
                      >
                        <FiArrowUpRight />
                      </Link>

                    </div>

                  </div>

                </motion.article>

              ))}

            </AnimatePresence>

          </motion.div>

          {/* Carousel Controls */}

          {filteredProjects.length > 1 && (

            <div className="projects-carousel-controls">

              <button
                className="projects-arrow"
                onClick={() => scrollProjects("left")}
                disabled={activeIndex === 0}
                aria-label="Previous project"
              >
                <FiChevronLeft />
              </button>

              <div className="projects-pagination">

                {filteredProjects.map((project, index) => (

                  <button
                    key={project.id}
                    className={`projects-dot ${
                      activeIndex === index ? "active" : ""
                    }`}
                    onClick={() => goToProject(index)}
                    aria-label={`Go to project ${index + 1}`}
                  />

                ))}

              </div>

              <button
                className="projects-arrow"
                onClick={() => scrollProjects("right")}
                disabled={activeIndex === filteredProjects.length - 1}
                aria-label="Next project"
              >
                <FiChevronRight />
              </button>

            </div>

          )}

          <button
  className="projects-scroll-hint"
  onClick={() => {
    sliderRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }}
  type="button"
>
  <FiArrowUpRight />
  Explore my projects
</button>

        </div>

        {/* Footer */}

        <motion.div
          className="projects-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <span className="projects-footer-line"></span>

          <span>MORE IDEAS. MORE CREATIONS. MORE TO COME.</span>

          <span className="projects-footer-line"></span>

        </motion.div>

      </div>

    </section>
  );
}

export default Projects;