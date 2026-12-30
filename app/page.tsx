import Contact from "./components/sections/Contact";
import Album from "./components/sections/Album";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Journey from "./components/sections/Journey";
import HowIWork from "./components/sections/HowIWork";
import Projects from "./components/sections/Projects";

export default function Home() {
  return (
    <main className="relative bg-[#0e0e0e]">
      <Navbar />
      <Hero />
      <About />
      <Journey />
      <HowIWork />
      <Projects />
      <Album />
      <Contact />
    </main>
  );
}
