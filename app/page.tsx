import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";

export default function Home() {
  return (
    <main className="relative bg-[#0e0e0e]">
      <Navbar />
      {/* Curtain reveal (adapted from the 21st GSAP footer reference):
          Portfolio is the top panel; as you scroll it lifts away and
          About Me is revealed underneath it. */}
      <Hero />
      <About />
      {/* Scroll room for the curtain lift (see .curtain-spacer). */}
      <div className="curtain-spacer" aria-hidden="true" />
    </main>
  );
}
