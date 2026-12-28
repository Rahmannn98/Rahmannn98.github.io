import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";

export default function Home() {
  return (
    <main className="relative bg-[#0e0e0e]">
      <Navbar />
      <Hero />
      <About />
      <Projects />
    </main>
  );
}
