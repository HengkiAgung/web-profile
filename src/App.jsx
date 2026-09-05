import { useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Portfolio from "./components/Portfolio";
import SideProjects from "./components/SideProjects";
import Footer from "./components/Footer";
import RopeTrail from "./components/RopeTrail";
import useScrollReveal from "./hooks/useScrollReveal";
import "./App.css";

function App() {
  const pageRef = useRef(null);
  useScrollReveal();

  return (
    <div className="page" ref={pageRef}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Skills />
        <Portfolio />
        <SideProjects />
      </main>
      <Footer />
      <RopeTrail containerRef={pageRef} />
    </div>
  );
}

export default App;
