import BlueprintDrawing from "../animations/BlueprintDrawing";
import Image from "next/image";
import ArrowLink from "../ui/ArrowLink";
import LampTransition from "../animations/LampTransition";
import RotatingText from "../animations/RotatingText";
import { jakarta } from "@/app/fonts/jakarta";
import styles from "./About.module.css";

const tools = [
  { name: "GitHub", icon: "/icons/github.png", width: "94.5%" },
  { name: "Xcode", icon: "/icons/xcode.png", width: "92%" },
  { name: "Metal", icon: "/icons/metal.png", width: "88%" },
  { name: "SwiftUI", icon: "/icons/swiftui.png", width: "86%" },
  { name: "Sketch", icon: "/icons/sketch.png", width: "86%" },
  { name: "Figma", icon: "/icons/figma.png", width: "89%" },
];

export default function About() {
  return (
    <div className={`${styles.aboutWrap} ${jakarta.className}`}>
      <section id="about" className={styles.about} aria-labelledby="about-title">
        <div className={styles.stage}>
          <LampTransition overlay />

          <div className={styles.header}>
            <BlueprintDrawing name="about" className={styles.blueprint} />
            <h2 id="about-title" className={styles.title}>
              About <span className={styles.titleAccent}>Me</span>
            </h2>
            <p className={styles.subtitle}>A Story and Journey</p>
          </div>

          <div className={styles.portrait}>
            <Image
              src="/images/profile/rahman.webp"
              alt="Saifulloh Rahman with his arms crossed in an office with plants behind him"
              width={1200}
              height={1800}
              sizes="(max-width: 800px) 280px, 19vw"
            />
            <div className={styles.portraitBlur} aria-hidden="true" />
            <ArrowLink className={styles.portraitContact} href="#contact">
              Get in Touch
            </ArrowLink>
          </div>

          <div className={styles.content}>
            <h3 className={styles.heading}>
              Saifulloh <span className={styles.headingAccent}>Rahman</span>
            </h3>

            <p className={styles.text}>
              Hello! You can call me <strong>Rahman</strong>. I’m a{" "}
              <strong className={styles.em}>
                <RotatingText words={["Product Designer", "Developer"]} interval={2500} />
              </strong>{" "}
              works with the Apple ecosystem and a passion for turning complex problems into
              simple, useful digital experiences. I combine user research, design,
              and technology with leadership and business thinking to build
              solutions that matter to people.
            </p>

            <p className={styles.text}>
              In 2026, I was selected as one of 100 learners from over 15,000
              applicants to join <strong>Apple Developer Academy</strong>. Through
              Challenge Based Learning, I designed and developed 8 iOS and macOS
              apps, both individually and in cross-functional teams.
            </p>

            <div className={styles.tools} aria-label="My Tools">
              <span className="sr-only">Tools I use: GitHub, Xcode, Metal, SwiftUI, Sketch and Figma.</span>
              <div className={styles.toolsMarquee} aria-hidden="true">
                <div className={styles.toolsTrack}>
                  {[0, 1].map((copy) => (
                    <ul key={copy} className={styles.toolsList}>
                      {tools.map((tool) => (
                        <li key={tool.name} className={styles.tool}>
                          <Image
                            src={tool.icon}
                            alt=""
                            width={152}
                            height={152}
                            sizes="(max-width: 1023px) 60px, 6vw"
                            style={{ width: tool.width }}
                          />
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className={styles.curtainSpacer} aria-hidden="true" />
    </div>
  );
}
