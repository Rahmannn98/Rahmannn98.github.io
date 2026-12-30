import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import HomeSectionLink from "../layout/HomeSectionLink";
import styles from "./ArrowLink.module.css";

type ArrowLinkProps = { className: string } & (
  | { href: string; children: ReactNode; backSection?: never }
  | { backSection: "journey" | "projects"; href?: never; children?: never }
);

export default function ArrowLink({ href, className, children, backSection }: ArrowLinkProps) {
  const classes = `${styles.cta} ${className}`;
  if (backSection) {
    return (
      <HomeSectionLink data-button="secondary" section={backSection} className={`${classes} ${styles.back}`}>
        <span className={styles.ctaArrow} aria-hidden="true"><ArrowLeft /></span>
        <span>Back</span>
      </HomeSectionLink>
    );
  }

  const external = /^https?:\/\//.test(href);
  const Anchor = href.startsWith("/") ? Link : "a";
  return (
    <Anchor data-button="primary" href={href} className={classes}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}>
      {typeof children === "string" ? <span>{children}</span> : children}
      <span className={styles.ctaArrow} aria-hidden="true"><ArrowRight /></span>
    </Anchor>
  );
}
