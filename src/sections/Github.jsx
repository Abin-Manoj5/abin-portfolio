import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiGithub,
  FiGitBranch,
  FiUsers,
  FiStar,
  FiExternalLink,
  FiArrowUpRight,
  FiCode,
  FiActivity,
} from "react-icons/fi";

import "./Github.css";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

function GitHub({ onDataLoaded }) {
  const [profile, setProfile] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchGitHubData() {
      try {
        const response = await fetch("/api/github");

        const responseText = await response.text();

        if (!response.ok) {
          throw new Error("Unable to fetch GitHub information.");
        }

        let data;

        try {
          data = JSON.parse(responseText);
        } catch {
          throw new Error("GitHub API returned an invalid response.");
        }

        if (!data.profile || !Array.isArray(data.repositories)) {
          throw new Error("GitHub API data is incomplete.");
        }

        setProfile(data.profile);
        setRepositories(data.repositories);

        if (onDataLoaded) {
          onDataLoaded(data.profile.public_repos);
        }
      } catch (err) {
        console.error("GitHub Error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchGitHubData();
  }, [onDataLoaded]);

  const stats = profile
    ? [
        {
          label: "Public Repositories",
          value: profile.public_repos,
          icon: <FiGitBranch />,
          suffix: "+",
        },
        {
          label: "Followers",
          value: profile.followers,
          icon: <FiUsers />,
          suffix: "",
        },
        {
          label: "Following",
          value: profile.following,
          icon: <FiActivity />,
          suffix: "",
        },
      ]
    : [];

  return (
    <section className="github-section section" id="github">

      <div className="github-glow github-glow-one"></div>
      <div className="github-glow github-glow-two"></div>

      <div className="container">

        {/* Heading */}

        <motion.div
          className="github-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="github-eyebrow">
            <span></span>
            OPEN SOURCE & ACTIVITY
            <span></span>
          </span>

          <h2>
            My GitHub <span className="gradient-text">Universe.</span>
          </h2>

          <p>
            Exploring, experimenting and building through code.
            Here's a glimpse into my development journey.
          </p>
        </motion.div>

        {/* Loading */}

        {loading ? (
          <div className="github-message">
            <div className="github-loader"></div>
            <span>Connecting to GitHub...</span>
          </div>
        ) : error ? (
          <div className="github-message github-error">
            <FiGithub />
            <h3>GitHub data unavailable</h3>
            <p>{error}</p>
          </div>
        ) : (
          <>
            {/* Profile */}

            <motion.div
              className="github-profile-card"
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >

              <div className="github-profile-info">

                <div className="github-avatar-wrapper">
                  <div className="github-avatar-ring"></div>

                  <img
                    src={profile.avatar_url}
                    alt={profile.login}
                    className="github-avatar"
                  />

                  <span className="github-online-dot"></span>
                </div>

                <div className="github-profile-details">

                  <span className="github-profile-label">
                    <FiGithub /> GITHUB PROFILE
                  </span>

                  <h3>{profile.name || profile.login}</h3>

                  <p className="github-username">
                    @{profile.login}
                  </p>

                  <span className="github-bio">
                    {profile.bio ||
                      "Developer exploring and building with code."}
                  </span>

                  {profile.location && (
                    <span className="github-location">
                      {profile.location}
                    </span>
                  )}

                </div>

              </div>

              <div className="github-profile-right">

                <span className="github-profile-status">
                  <span></span>
                  OPEN TO EXPLORE
                </span>

                <a
                  href={profile.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="github-profile-link"
                >
                  Visit Profile
                  <FiArrowUpRight />
                </a>

              </div>

            </motion.div>

            {/* Statistics */}

            <motion.div
              className="github-stats"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >

              {stats.map((stat, index) => (
                <motion.div
                  className="github-stat-card"
                  variants={itemVariants}
                  key={stat.label}
                  whileHover={{ y: -7 }}
                >

                  <div className="github-stat-top">
                    <div className="github-stat-icon">
                      {stat.icon}
                    </div>

                    <span className="github-stat-index">
                      0{index + 1}
                    </span>
                  </div>

                  <h3>
                    {stat.value}
                    {stat.suffix}
                  </h3>

                  <span className="github-stat-label">
                    {stat.label}
                  </span>

                  <div className="github-stat-line">
                    <span></span>
                  </div>

                </motion.div>
              ))}

            </motion.div>

            {/* Repository heading */}

            <motion.div
              className="github-repo-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >

              <div>
                <span>CODE & CONTRIBUTIONS</span>
                <h3>Latest Repositories<span>.</span></h3>
                <p>A selection of projects from my GitHub workspace.</p>
              </div>

              <div className="github-repo-heading-icon">
                <FiCode />
              </div>

            </motion.div>

            {/* Repository cards */}

            {repositories.length > 0 ? (
              <motion.div
                className="github-repo-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >

                {repositories.map((repo, index) => (
                  <motion.a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="github-repo-card"
                    key={repo.id}
                    variants={itemVariants}
                    whileHover={{ y: -7 }}
                  >

                    <div className="repo-top">

                      <div className="repo-icon">
                        <FiCode />
                      </div>

                      <div className="repo-external">
                        <FiArrowUpRight />
                      </div>

                    </div>

                    <span className="repo-index">
                      REPOSITORY / {String(index + 1).padStart(2, "0")}
                    </span>

                    <h4>{repo.name}</h4>

                    <p>
                      {repo.description ||
                        "A development project built with creativity and code."}
                    </p>

                    <div className="repo-meta">

                      <span className="repo-language">
                        <span className="repo-language-dot"></span>
                        {repo.language || "Not specified"}
                      </span>

                      <span className="repo-stars">
                        <FiStar />
                        {repo.stargazers_count}
                      </span>

                    </div>

                    <div className="repo-card-bottom">
                      <span>EXPLORE REPOSITORY</span>
                      <FiArrowUpRight />
                    </div>

                  </motion.a>
                ))}

              </motion.div>
            ) : (
              <div className="github-message">
                No public repositories are available yet.
              </div>
            )}

            {/* Bottom profile link */}

            <motion.div
              className="github-bottom"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <div className="github-bottom-icon">
                <FiGithub />
              </div>

              <div>
                <h4>Want to explore more?</h4>
                <p>Discover all my repositories and coding projects.</p>
              </div>

              <a
                href={profile.html_url}
                target="_blank"
                rel="noreferrer"
              >
                Explore GitHub
                <FiExternalLink />
              </a>

            </motion.div>

          </>
        )}

      </div>
    </section>
  );
}

export default GitHub;