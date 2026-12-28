import BlueprintDrift from "../animations/BlueprintDrift";
import ShutterText from "../animations/ShutterText";
import TypingText from "../animations/TypingText";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.home} aria-labelledby="home-title">
      <BlueprintDrift />

      <div className={styles.mark}>
        <h1 id="home-title" className={styles.title}>
          <ShutterText text="Portfolio" />
        </h1>
        <span className={styles.year} aria-hidden="true">
          {/* Animasi ketik/morphing sama seperti label di bawahnya;
              kata yang sama diulang agar "2027" terhapus lalu mengetik ulang. */}
          <TypingText words={["2027", "2027"]} interval={3000} />
        </span>
      </div>

    </section>
  );
}
