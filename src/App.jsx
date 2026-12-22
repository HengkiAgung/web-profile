import Header from "./components/Header";
import Hero from "./components/Hero";
import AISystems from "./components/AISystems";
import Work from "./components/Work";
import Experience from "./components/Experience";
import About from "./components/About";
import Capabilities from "./components/Capabilities";
import SideProjects from "./components/SideProjects";
import Contact from "./components/Contact";
import useReveal from "./hooks/useReveal";

export default function App() {
  useReveal();

  return (
    <>
      <a href="#ai" className="skip-link">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <AISystems />
        <Work />
        <Experience />
        <About />
        <Capabilities />
        <SideProjects />
      </main>
      <Contact />
    </>
  );
}
