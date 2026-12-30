import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import HomeSectionLink from "../layout/HomeSectionLink";
import styles from "./ArrowLink.module.css";

type ArrowLinkProps = { className: string } & (
  | { href: string; children: string; backSection?: never }
  | { backSection: "journey" | "projects"; href?: never; children?: never }
);

export default function ArrowLink({ href, className, children, backSection }: ArrowLinkProps) {
  const classes = `${styles.cta} ${className}`;
  if (backSection) {
    return (
      <HomeSectionLink section={backSection} className={`${classes} ${styles.back}`}>
        <span className={styles.ctaArrow} aria-hidden="true"><ArrowLeft /></span>
        <span>Back</span>
      </HomeSectionLink>
    );
  }

  const Anchor = href.startsWith("/") ? Link : "a";
  return (
    <Anchor href={href} className={classes}>
      <span>{children}</span>
      <span className={styles.ctaArrow} aria-hidden="true"><ArrowRight /></span>
    </Anchor>
  );
}
