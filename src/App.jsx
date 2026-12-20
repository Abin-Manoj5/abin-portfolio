import "./App.css";

import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useLayoutEffect, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";

import Navbar from "./components/Navbar";
import Home from "./sections/Home";
import About from "./sections/About";
import Statistics from "./components/Statistics";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Certifications from "./sections/Certifications";
import Projects from "./sections/Projects";
import Github from "./sections/Github";
import Contact from "./sections/Contact";
import AllProjects from "./pages/AllProjects";

import Footer from "./components/Footer";
import AIAssistant from "./components/AIAssistant";
import BackToTop from "./components/BackToTop";
import ScrollProgress from "./components/ScrollProgress";
import CustomCursor from "./components/CustomCursor";
import ParticleBackground from "./components/ParticleBackground";
import NotFound from "./pages/NotFound";
import LoadingScreen from "./components/LoadingScreen";
import AuroraBackground from "./components/AuroraBackground";

import ProjectDetails from "./pages/ProjectDetails";


function HomePage() {
  const location = useLocation();
  const [repoCount, setRepoCount] = useState(0);

  

  return (
    <>
      <ScrollProgress />
      <BackToTop />
      <Navbar />

      <main>
        <Home />
        <About />

        <Statistics repoCount={repoCount} />

        <Skills />
        <Experience />
        <Certifications />
        <Projects />

        <Github onDataLoaded={setRepoCount} />
        <Contact />
      </main>

      <Footer />
      <AIAssistant />
    </>
  );
}


function AnimatedRoutes() {
  const location = useLocation();

  useLayoutEffect(() => {
    if (location.pathname === "/") {
      if (location.hash) {
        const timer = setTimeout(() => {
          const sectionId = location.hash.substring(1);

// Home should always return to the very top
if (sectionId === "home") {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
  return;
}

const section = document.getElementById(sectionId);

          if (section) {
            // Find the section heading
            const heading = section.querySelector("h1, h2");

            // Get the fixed navbar height
            const navbar = document.querySelector(".navbar");
            const navbarHeight = navbar
              ? navbar.getBoundingClientRect().height
              : 80;

            // Scroll directly to the heading
            const target = heading || section;

            const scrollPosition =
              target.getBoundingClientRect().top +
              window.scrollY -
              navbarHeight -
              90;

            window.scrollTo({
              top: scrollPosition,
              behavior: "smooth",
            });
          }
        }, 450);

        return () => clearTimeout(timer);
      }

      window.scrollTo(0, 0);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{
          duration: 0.35,
          ease: "easeInOut",
        }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />

          <Route
            path="/projects/:id"
            element={<ProjectDetails />}
          />
          <Route path="/projects" element={<AllProjects />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}


function App() {
  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  return (
    <>
      <CustomCursor />

      <AuroraBackground />
      <ParticleBackground />

      <LoadingScreen />

      <AnimatedRoutes />
    </>
  );
}

export default App;