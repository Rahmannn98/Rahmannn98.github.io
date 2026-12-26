import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";

export default function Home() {
  return (
    <main className="relative bg-[#0e0e0e]">
      <Navbar />
      {/* Curtain reveal (adapted from the 21st GSAP footer reference):
          Portfolio is the top panel; as you scroll it lifts away and
          About Me is revealed underneath it. The sticky range of About
          ends right after the lift (see .about-wrap), so About then
          scrolls away normally and Projects connects underneath it. */}
      <Hero />
      <div className="about-wrap">
        <About />
        {/* Scroll room for the curtain lift (see .curtain-spacer). */}
        <div className="curtain-spacer" aria-hidden="true" />
      </div>
      <Projects />
    </main>
  );
}
