import { useEffect, useRef } from "react";
import "./ParticleBackground.css";

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    let particles = [];
    let animationFrame;
    let lastScroll = window.scrollY;

    const isLightMode = () => {
      return (
        document.documentElement.getAttribute("data-theme") === "light" ||
        document.body.classList.contains("light-theme") ||
        document.documentElement.classList.contains("light-theme")
      );
    };

    const createParticles = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const count = Math.min(
        Math.floor((canvas.width * canvas.height) / 10000),
        150
      );

      particles = Array.from({ length: count }, () => {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;

        return {
          x,
          y,
          baseX: x,
          baseY: y,
          vx: 0,
          vy: 0,
          size: Math.random() * 1.5 + 0.8,
          opacity: Math.random() * 0.4 + 0.5,
        };
      });
    };

    // Scatter particles when scrolling
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const difference = currentScroll - lastScroll;

      if (Math.abs(difference) > 0) {
        const force = Math.min(Math.abs(difference) * 0.12, 10);
        const direction = difference > 0 ? 1 : -1;

        particles.forEach((particle) => {
          const angle = Math.random() * Math.PI * 2;

          particle.vx += Math.cos(angle) * force;
          particle.vy +=
            Math.sin(angle) * force + direction * force * 0.4;
        });
      }

      lastScroll = currentScroll;
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const lightMode = isLightMode();

      // Move particles
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vx *= 0.94;
        particle.vy *= 0.94;

        // Return to original positions
        particle.x += (particle.baseX - particle.x) * 0.012;
        particle.y += (particle.baseY - particle.y) * 0.012;
      });

      // Draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];

          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;

          const distance = Math.sqrt(dx * dx + dy * dy);
          const maxDistance = 140;

          if (distance < maxDistance) {
            const opacity = (1 - distance / maxDistance) *
              (lightMode ? 0.45 : 0.3);

            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);

            ctx.strokeStyle = lightMode
              ? `rgba(91, 33, 182, ${opacity})`
              : `rgba(167, 139, 250, ${opacity})`;

            ctx.lineWidth = lightMode ? 1 : 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((particle) => {
        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          particle.size,
          0,
          Math.PI * 2
        );

        ctx.shadowBlur = lightMode ? 14 : 12;

        ctx.shadowColor = lightMode
          ? "rgba(91, 33, 182, 0.9)"
          : "rgba(139, 92, 246, 0.9)";

        ctx.fillStyle = lightMode
          ? `rgba(91, 33, 182, ${particle.opacity})`
          : `rgba(167, 139, 250, ${particle.opacity})`;

        ctx.fill();

        ctx.shadowBlur = 0;
      });

      animationFrame = requestAnimationFrame(animate);
    };

    createParticles();

    window.addEventListener("resize", createParticles);
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    animate();

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener("resize", createParticles);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-background" />;
};

export default ParticleBackground;