import Contact from "./components/sections/Contact";
import Album from "./components/sections/Album";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Journey from "./components/sections/Journey";
import Projects from "./components/sections/Projects";

export default function Home() {
  return (
    <main className="relative bg-[#0e0e0e]">
      <Navbar />
      <Hero />
      <About />
      <Journey />
      <Projects />
      <Album />
      <Contact />
    </main>
  );
}
