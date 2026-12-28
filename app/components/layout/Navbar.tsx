"use client";

import { contactUrl } from "@/app/data/profile";
import * as React from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import { Home, User, FolderKanban, ExternalLink } from "lucide-react";
import styles from "./Navbar.module.css";

const navigationItems = [
  { label: "Home", href: "#home", id: "home", icon: Home },
  { label: "About Me", href: "#about", id: "about", icon: User },
  { label: "Projects", href: "#projects", id: "projects", icon: FolderKanban },
  { label: "Contact", href: contactUrl, id: "contact", icon: ExternalLink },
];

const SHOW_TOP_THRESHOLD = 40;
const SCROLL_IDLE_DELAY_MS = 500;

const containerVariants: Variants = {
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      y: { type: "spring", damping: 22, stiffness: 280 },
      opacity: { duration: 0.25, ease: "easeOut" },
      scale: { type: "spring", damping: 22, stiffness: 280 },
    },
  },
  hidden: {
    y: -110,
    opacity: 0,
    scale: 0.94,
    transition: {
      y: { duration: 0.28, ease: [0.4, 0, 1, 1] },
      opacity: { duration: 0.2, ease: "easeIn" },
      scale: { duration: 0.25, ease: "easeIn" },
    },
  },
};

type DockItemProps = {
  item: (typeof navigationItems)[number];
  mouseX: MotionValue<number>;
  isActive: boolean;
  isVisible: boolean;
  onSelect: (id: string, event: React.MouseEvent<HTMLAnchorElement>) => void;
};

function DockItem({ item, mouseX, isActive, isVisible, onSelect }: DockItemProps) {
  const ref = React.useRef<HTMLAnchorElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const sizeSync = useTransform(distance, [-110, 0, 110], [42, 56, 42]);
  const size = useSpring(sizeSync, { mass: 0.12, stiffness: 220, damping: 16 });

  const liftSync = useTransform(distance, [-110, 0, 110], [0, 7, 0]);
  const y = useSpring(liftSync, { mass: 0.12, stiffness: 220, damping: 16 });

  const Icon = item.icon;

  return (
    <motion.a
      ref={ref}
      href={item.href}
      aria-label={item.label}
      aria-current={isActive ? "page" : undefined}
      style={isVisible ? { width: size, height: size, y } : undefined}
      onClick={(event) => {
        event.stopPropagation();
        if (item.href.startsWith("#")) onSelect(item.id, event);
      }}
      className={isActive ? `${styles.item} ${styles.isActive}` : styles.item}
    >
      <Icon className={styles.icon} strokeWidth={1.85} />
      {isActive && <span className={styles.dot} aria-hidden="true" />}
    </motion.a>
  );
}

/**
 * Icon-only Dock navigation (adapted from 21st.dev "@ruixen.ui/components/dock")
 * that hides while scrolling down and reappears when staying on a section.
 */
export default function Navbar() {
  const [isVisible, setVisible] = React.useState(true);
  const [activeId, setActiveId] = React.useState("home");
  const mouseX = useMotionValue(Infinity);
  const { scrollY } = useScroll();
  const lastScrollY = React.useRef(0);
  const idleTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearIdleTimer = React.useCallback(() => {
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    return () => clearIdleTimer();
  }, [clearIdleTimer]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY.current;
    lastScrollY.current = latest;

    if (latest <= SHOW_TOP_THRESHOLD) {
      clearIdleTimer();
      setVisible(true);
      return;
    }

    if (latest > previous) {
      setVisible(false);
      mouseX.set(Infinity);
      clearIdleTimer();
      idleTimerRef.current = setTimeout(() => {
        setVisible(true);
        idleTimerRef.current = null;
      }, SCROLL_IDLE_DELAY_MS);
    } else if (latest < previous) {
      clearIdleTimer();
      setVisible(true);
    }
  });

  React.useEffect(() => {
    const ids = navigationItems.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.5, 0.8] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelect = (
    id: string,
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    setActiveId(id);

    if (id === "home") {
      const homeEl = document.getElementById("home");
      if (homeEl) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.history.replaceState(null, "", "#home");
      }
      return;
    }

    if (id === "about") {
      const heroEl = document.getElementById("home");
      if (heroEl) {
        event.preventDefault();
        window.scrollTo({ top: heroEl.offsetHeight, behavior: "smooth" });
        window.history.replaceState(null, "", "#about");
      }
      return;
    }

    const target = document.getElementById(id);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <header className={styles.dockNav}>
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={isVisible ? "visible" : "hidden"}
        variants={containerVariants}
        onMouseMove={(event) => {
          if (isVisible) mouseX.set(event.pageX);
        }}
        onMouseLeave={() => mouseX.set(Infinity)}
        aria-label="Main navigation"
        aria-hidden={!isVisible}
        inert={!isVisible}
        className={isVisible ? styles.bar : `${styles.bar} ${styles.isHidden}`}
      >
        <div className={styles.items}>
          {navigationItems.map((item) => (
            <DockItem
              key={item.id}
              item={item}
              mouseX={mouseX}
              isActive={activeId === item.id}
              isVisible={isVisible}
              onSelect={handleSelect}
            />
          ))}
        </div>
      </motion.nav>
    </header>
  );
}
