import ShutterText from "./ShutterText";
import MorphingText from "./MorphingText";

export default function Hero() {
  return (
    <section id="home" className="home" aria-labelledby="home-title">
      <div className="home__grid" aria-hidden="true" />

      <div className="home__mark">
        <h1 id="home-title" className="home__title">
          <ShutterText text="Portfolio" />
        </h1>
        <span className="home__year" aria-hidden="true">
          {/* Animasi ketik/morphing sama seperti label di bawahnya;
              kata yang sama diulang agar "2027" terhapus lalu mengetik ulang. */}
          <MorphingText words={["2027", "2027"]} interval={3000} />
        </span>
      </div>

    </section>
  );
}
