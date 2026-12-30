import ContactMotion from "./ContactMotion";
import BlueprintDrawing from "../animations/BlueprintDrawing";
import ArrowLink from "../ui/ArrowLink";
import { ArrowUp, Globe, Mail } from "lucide-react";
import { linkedinUrl } from "@/app/data/profile";
import { jakarta } from "@/app/fonts/jakarta";
import styles from "./Contact.module.css";

function Instagram() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTok() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M13 2h3.5A5.4 5.4 0 0 0 22 7.4V11a9 9 0 0 1-5.5-1.85v6.4a6.55 6.55 0 1 1-5.8-6.51v3.65a3 3 0 1 0 2.3 2.91Z" />
    </svg>
  );
}

const links = [
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/saifullohrahman?gwpx=MXg4M3ZmZ3E5dnk0Mw%3D%3D&utm_source=qr" },
  { name: "TikTok", icon: TikTok, href: "https://www.tiktok.com/@rahmannnnnn24?_r=1&_t=ZS-9Ce67lsERK0" },
  { name: "Email", icon: Mail, href: "mailto:saifullohrahman98@gmail.com" },
  { name: "Website", icon: Globe, href: "https://rahmannn98.github.io/" },
];

const specialties = ["Product Design", "User Research", "Interaction Design", "SwiftUI", "Prototyping"];

export default function Contact() {
  return (
    <ContactMotion className={jakarta.className}>
      <div className={styles.ribbon} aria-hidden="true">
        <div className={styles.track}>
          {[0, 1, 2].map(copy => (
            <div key={copy}>
              {specialties.map(label => <span key={label}>{label}</span>)}
            </div>
          ))}
        </div>
      </div>
      <div className={styles.content}>
        <BlueprintDrawing name="contact" className={styles.blueprint} />
        <h2 id="contact-title" className="font-display">Let’s Connect</h2>
        <p className={styles.copy}>Have a project in mind? Let’s work together.</p>
        <ArrowLink className={styles.primary} href={linkedinUrl}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <rect width="24" height="24" rx="2.5" fill="#0a76ad" />
            <circle cx="5.6" cy="5.6" r="2" fill="white" />
            <path fill="white" d="M4 9h3.3v11H4zm5.6 0h3.15v1.5C13.5 9.3 14.6 8.7 16 8.7c3 0 4.3 1.7 4.3 5V20H17v-5.8c0-1.8-.5-2.6-1.9-2.6-1.5 0-2.2 1-2.2 2.8V20H9.6z"/>
          </svg>
          <span>Connect on LinkedIn</span>
        </ArrowLink>
        <div className={styles.links}>
          {links.map(({ name, href, icon: Icon }) => (
            <a data-button="secondary" data-accent="mint" key={name} href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">
              <Icon aria-hidden />{name}
            </a>
          ))}
        </div>
      </div>
      <footer className={styles.footer}>
        <span className={styles.wordmark} aria-hidden="true">RAHMAN</span>
        <small>© {new Date().getFullYear()} Saifulloh Rahman</small>
        <a data-button="icon" href="#home" aria-label="Back to top" title="Back to top">
          <ArrowUp size={20} aria-hidden />
        </a>
      </footer>
    </ContactMotion>
  );
}
