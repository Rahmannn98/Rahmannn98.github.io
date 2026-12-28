import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import styles from "./ArrowLink.module.css";

type ArrowLinkProps = {
  href: string;
  className: string;
  children: string;
  chevron?: boolean;
};

export default function ArrowLink({ href, className, children, chevron }: ArrowLinkProps) {
  const Anchor = href.startsWith("/") ? Link : "a";

  return (
    <Anchor href={href} className={`${styles.cta} ${className}`}>
      <span className={styles.ctaLabel}>{children}</span>
      <span className={styles.ctaArrow} aria-hidden="true">
        {chevron ? <ChevronRight strokeWidth={2.6} /> : <ArrowRight />}
      </span>
    </Anchor>
  );
}
