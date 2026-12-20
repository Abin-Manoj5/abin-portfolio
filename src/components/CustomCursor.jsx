import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./CustomCursor.css";

function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      setHovered(
        !!e.target.closest("a, button, input, textarea, select")
      );
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div
        className="cursor-glow"
        animate={{
          x: position.x,
          y: position.y,
          opacity: 1,
        }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 20,
        }}
      />

      <motion.div
        className={`cursor-dot ${hovered ? "cursor-dot-hover" : ""}`}
        animate={{
          x: position.x,
          y: position.y,
          scale: hovered ? 1.5 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 25,
        }}
      />
    </>
  );
}

export default CustomCursor;