import { motion } from "framer-motion";

import {
  FaHtml5 as SiHtml5,
  FaCss3Alt as SiCss3,
  FaJs as SiJavascript,
  FaReact as SiReact,
  FaBootstrap as SiBootstrap,
  FaPython as SiPython,
  FaGitAlt as SiGit,
  FaGithub as SiGithub,
  FaBolt as SiVite,
} from "react-icons/fa";

import {
  FaCode,
  FaServer,
  FaDatabase,
  FaFileWord,
  FaFileExcel,
  FaFilePowerpoint,
} from "react-icons/fa";

import {
  SiPostman,
  SiHoppscotch,
} from "react-icons/si";

import { VscVscode as SiVisualstudiocode } from "react-icons/vsc";

import { FiCode, FiLayers } from "react-icons/fi";

import "./Skills.css";

const frontendSkills = [
  { name: "HTML5", icon: <SiHtml5 />, level: "Familiar", percentage: 75 },
  { name: "CSS3", icon: <SiCss3 />, level: "Learning", percentage: 65 },
  { name: "JavaScript", icon: <SiJavascript />, level: "Learning", percentage: 45 },
  { name: "React", icon: <SiReact />, level: "Learning", percentage: 50 },
  { name: "Bootstrap", icon: <SiBootstrap />, level: "Familiar", percentage: 70 },
];

const programmingSkills = [
  { name: "Python", icon: <SiPython />, level: "Learning", percentage: 60 },
  { name: "C", icon: <FaCode />, level: "Basic", percentage: 40 },
  { name: "C++", icon: <FaCode />, level: "Basic", percentage: 35 },
  { name: "PHP", icon: <FaCode />, level: "Basic", percentage: 35 },
];

const backendSkills = [
  { name: "Django", icon: <FaServer />, level: "Learning", percentage: 45 },
];

const databaseSkills = [
  { name: "SQL", icon: <FaDatabase />, level: "Basic", percentage: 50 },
  { name: "MySQL", icon: <FaDatabase />, level: "Basic", percentage: 50 },
];

const tools = [
  { name: "Git", icon: <SiGit /> },
  { name: "GitHub", icon: <SiGithub /> },
  { name: "Vite", icon: <SiVite /> },
  { name: "VS Code", icon: <SiVisualstudiocode /> },
  { name: "Postman", icon: <SiPostman /> },
  { name: "Hoppscotch", icon: <SiHoppscotch /> },
  { name: "Microsoft Word", icon: <FaFileWord /> },
  { name: "Microsoft Excel", icon: <FaFileExcel /> },
  { name: "PowerPoint", icon: <FaFilePowerpoint /> },
];

const cardVariants = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

function SkillItem({ skill }) {
  return (
    <motion.div
      className="tech-item"
      whileHover={{
        y: -7,
        scale: 1.035,
        transition: { duration: 0.25 },
      }}
    >
      <motion.div
        className="tech-icon"
        whileHover={{ rotate: 8, scale: 1.15 }}
      >
        {skill.icon}
      </motion.div>

      <div className="tech-name">{skill.name}</div>

      {skill.level && (
        <>
          <span className={`tech-level ${skill.level.toLowerCase()}`}>
            {skill.level}
          </span>

          <div className="skill-meter">
            <motion.div
              className="skill-meter-fill"
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.percentage}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
          </div>
        </>
      )}
    </motion.div>
  );
}

function Skills() {
  return (
    <section className="skills-section section" id="skills">
      <div className="container">

        <motion.div
          className="skills-top"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={cardVariants}
        >
          <div>
            <span className="skills-eyebrow">
              <span></span> WHAT I WORK WITH
            </span>

            <h2>
              My Tech <span className="gradient-text">Universe.</span>
            </h2>

            <p>
              A growing collection of technologies, tools and skills
              that I use to turn ideas into digital experiences.
            </p>
          </div>

          <div className="skills-top-decoration">
            <FiCode />
            <span>01 — TECH STACK</span>
          </div>
        </motion.div>

        <div className="skills-bento">

          <motion.div
            className="bento-card frontend-card"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <div className="bento-card-top">
              <div>
                <span className="bento-number">01 / FRONTEND</span>
                <h3>Interface <span>Development</span></h3>
              </div>

              <div className="bento-heading-icon">
                <FiLayers />
              </div>
            </div>

            <p className="bento-description">
              Creating responsive interfaces and exploring modern
              frontend development.
            </p>

            <div className="frontend-tech-grid">
              {frontendSkills.map((skill) => (
                <SkillItem key={skill.name} skill={skill} />
              ))}
            </div>

            <div className="bento-glow"></div>
          </motion.div>

          <motion.div
            className="bento-card programming-card"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: 0.12 }}
          >
            <span className="bento-number">02 / PROGRAMMING</span>

            <h3>Logic & <span>Code</span></h3>

            <p className="bento-description">
              Strengthening programming fundamentals and
              problem-solving abilities.
            </p>

            <div className="programming-content">
              {programmingSkills.map((skill) => (
                <SkillItem key={skill.name} skill={skill} />
              ))}
            </div>
          </motion.div>

          <motion.div
            className="bento-card backend-card"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <span className="bento-number">03 / BACKEND</span>

            <h3>Backend <span>Development</span></h3>

            <p className="bento-description">
              Exploring server-side development using Python frameworks.
            </p>

            <div className="programming-content">
              {backendSkills.map((skill) => (
                <SkillItem key={skill.name} skill={skill} />
              ))}
            </div>
          </motion.div>

          <motion.div
            className="bento-card database-card"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <span className="bento-number">04 / DATABASE</span>

            <h3>Data <span>Management</span></h3>

            <p className="bento-description">
              Understanding relational databases and SQL queries.
            </p>

            <div className="programming-content">
              {databaseSkills.map((skill) => (
                <SkillItem key={skill.name} skill={skill} />
              ))}
            </div>
          </motion.div>

          <motion.div
            className="bento-card tools-card"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <span className="bento-number">05 / WORKFLOW</span>

            <h3>Development Tools & <span>Applications</span></h3>

            <p className="bento-description">
              Tools that support my development workflow.
            </p>

            <div className="tools-grid">
              {tools.map((tool) => (
                <SkillItem key={tool.name} skill={tool} />
              ))}
            </div>
          </motion.div>

        </div>

        <motion.div
          className="skills-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="skills-bottom-line"></div>

          <p>
            <span className="skills-status-dot"></span>
            Constantly learning. Continuously building.
          </p>

          <span className="skills-bottom-label">
            ABIN MANOJ © 2026
          </span>
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;