import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft } from "react-icons/fi";
import CustomCursor from "../components/CustomCursor";
import "./NotFound.css";

function NotFound() {
  return (
    <div className="not-found-page">
        <CustomCursor />
      <motion.div
        className="not-found-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span className="error-label">ERROR 404</span>

        <h1>4<span>0</span>4</h1>

        <h2>Lost in the digital space?</h2>

        <p>
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back on track.
        </p>

        <Link to="/" className="not-found-button">
          <FiArrowLeft />
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
}

export default NotFound;