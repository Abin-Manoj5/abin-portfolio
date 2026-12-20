import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  FiCode,
  FiAward,
  FiLayers,
  FiGithub,
} from "react-icons/fi";

import "./Statistics.css";

function CountUp({ target, active }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    let current = 0;
    const duration = 1200;
    const steps = 40;
    const increment = target / steps;

    const timer = setInterval(() => {
      current += increment;

      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [active, target]);

  return count;
}

function Statistics({ repoCount = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const statistics = [
    {
      icon: <FiCode />,
      number: 2,
      suffix: "+",
      label: "Projects Completed",
    },
    {
      icon: <FiLayers />,
      number: 10,
      suffix: "+",
      label: "Technologies",
    },
    {
      icon: <FiAward />,
      number: 3,
      suffix: "",
      label: "Certifications",
    },
    {
      icon: <FiGithub />,
      number: repoCount,
      suffix: "",
      label: "GitHub Repositories",
    },
  ];

  return (
    <section className="statistics-section" ref={ref}>
      <div className="statistics-container">

        <div className="statistics-heading">
          <span>MY JOURNEY</span>
          <h2>
            Numbers That <strong>Speak</strong>
          </h2>
          <p>A quick overview of my development journey.</p>
        </div>

        <div className="statistics-grid">
          {statistics.map((item, index) => (
            <motion.div
              className="stat-card"
              key={item.label}
              initial={{ opacity: 0, y: 35 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div className="stat-icon">{item.icon}</div>

              <h3>
                <CountUp target={item.number} active={isInView} />
                {item.suffix}
              </h3>

              <p>{item.label}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Statistics;