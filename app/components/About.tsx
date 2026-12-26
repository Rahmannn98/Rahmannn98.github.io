import Image from "next/image";
import TextMorph from "./TextMorph";
import LampTransition from "./LampTransition";

const tools = [
  { name: "GitHub", icon: "/github.png", width: "94.5%" },
  { name: "Xcode", icon: "/xcode.png", width: "92%" },
  { name: "Metal", icon: "/metal.png", width: "88%" },
  { name: "SwiftUI", icon: "/swiftui.png", width: "86%" },
  { name: "Sketch", icon: "/sketch.png", width: "86%" },
  { name: "Figma", icon: "/figma.png", width: "89%" },
];

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="about__stage">
        <div className="about__bg" aria-hidden="true">
          <div className="about__glow" />
        </div>
        <LampTransition color="#00f2a3" className="lamp-divider--about" />

        <div className="about__header">
          <h2 id="about-title" className="about__title">
            About <span className="about__title-accent">Me</span>
          </h2>
          <p className="about__subtitle">A Story and Journey</p>
        </div>

        <div className="about__portrait">
          <Image
            src="/Rahman.JPG"
            alt="Saifulloh Rahman with his arms crossed in an office with plants behind him"
            width={4160}
            height={6240}
            sizes="(max-width: 1023px) 320px, 20vw"
            loading="eager"
          />
          <div className="about__portrait-fade" aria-hidden="true" />
          <div className="about__portrait-blur" aria-hidden="true" />
          <div className="about__portrait-bar">
            <a className="about__portrait-contact" href="#contact">
              <span className="about__portrait-contact-label">Get in touch</span>
              <span className="about__portrait-contact-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
              </span>
            </a>
          </div>
        </div>


        <div className="about__content">
          <h3 className="about__heading">
            Saifulloh <span className="about__heading-accent">Rahman</span>
          </h3>

          <p className="about__text">
            Hello! You can call me <strong>Rahman</strong>. i’m a{" "}
            <strong className="about__em">
              <TextMorph words={["Product Designer", "Developer", "Engineer"]} interval={2500} />
            </strong>{" "}
            works with
            the Apple ecosystem and a passion for turning complex problems into
            simple, useful digital experiences. I combine user research, design,
            and technology with leadership and business thinking to build
            solutions that matter to people.
          </p>

          <p className="about__text">
            In 2026, I was selected as one of 100 learners from over 15,000
            applicants to join <strong>Apple Developer Academy</strong>. Through
            Challenge Based Learning, I designed and developed 8 iOS and macOS
            apps, both individually and in cross-functional teams.
          </p>

          <div className="about__tools" aria-label="My Tools">
            <span className="sr-only">Tools I use: GitHub, Xcode, Metal, SwiftUI, Sketch and Figma.</span>
            <div className="about__tools-marquee" aria-hidden="true">
              <div className="about__tools-track">
                {[0, 1].map((copy) => (
                  <ul key={copy} className="about__tools-list">
                    {tools.map((tool) => (
                      <li key={tool.name} className="about__tool">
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
  );
}
