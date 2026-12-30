"use client";

import Image from "next/image";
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
import { Home, User, ChevronDown, FolderKanban, Send } from "lucide-react";
import styles from "./Navbar.module.css";

const primaryItems = [
  { label: "Home", href: "#home", id: "home", icon: Home },
  { label: "About Me", href: "#about", id: "about", icon: User },
  { label: "Projects", href: "#projects", id: "projects", icon: FolderKanban },
  { label: "Contact", href: "#contact", id: "contact", icon: Send },
];

const moreItems = [
  { label: "How I Got Here", href: "#journey", id: "journey", description: "From Bali to Jakarta", photo: "arrival" },
  { label: "How I Work", href: "#work", id: "work", description: "My design process in five steps", photo: "academy-1-4" },
  { label: "Photo Album", href: "#album", id: "album", description: "Snapshots from 2022 to 2026", photo: "selfie" },
];

const navigationItems = [...primaryItems, ...moreItems];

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
  item: (typeof primaryItems)[number];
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
 * Dock navigation (adapted from 21st.dev "@ruixen.ui/components/dock")
 * that hides while scrolling down and reappears when staying on a section.
 */
export default function Navbar() {
  const dock = React.useRef<HTMLElement>(null);
  const [showDock, setVisible] = React.useState(true);
  const [overFilters, setOverFilters] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const isVisible = open || (showDock && !overFilters);
  const [activeId, setActiveId] = React.useState("home");
  const moreActive = moreItems.some(item => item.id === activeId);
  const mouseX = useMotionValue(Infinity);

  React.useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent | FocusEvent) {
      if (event.target instanceof Node && !dock.current?.contains(event.target)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  const { scrollY } = useScroll();
  const lastScrollY = React.useRef(0);
  const idleTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    // Repair previously saved home URLs such as /#projects#journey.
    const { hash } = window.location;
    if (hash.indexOf("#", 1) < 0) return;
    const fragment = hash.slice(hash.lastIndexOf("#"));
    const item = navigationItems.find(({ href }) => href === fragment);
    const target = item && document.getElementById(item.id);
    if (!target) return;
    window.history.replaceState(null, "", fragment);
    target.scrollIntoView({ block: "start", behavior: "instant" });
  }, []);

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

    // Track a narrow band of the viewport even for sections taller than the screen.
    let observer: IntersectionObserver;
    let filterObserver: IntersectionObserver | undefined;
    const filters = document.getElementById("album-filters");
    const observeSections = () => {
      observer?.disconnect();
      filterObserver?.disconnect();
      // Keep the filter buttons accessible while they pass through the fixed dock.
      if (filters && dock.current) {
        const { top, bottom } = dock.current.getBoundingClientRect();
        filterObserver = new IntersectionObserver(([entry]) => {
          setOverFilters(entry.isIntersecting);
        }, { rootMargin: `${8 - top}px 0px ${bottom + 8 - window.innerHeight}px 0px` });
        filterObserver.observe(filters);
      }
      const top = Math.floor(window.innerHeight * 0.4);
      const bottom = window.innerHeight - top - 2;
      observer = new IntersectionObserver(() => {
        const current = elements.find((element) => {
          const rect = element.getBoundingClientRect();
          return rect.top <= top + 1 && rect.bottom > top + 1;
        });
        if (current) setActiveId(current.id);
      }, { rootMargin: `-${top}px 0px -${bottom}px 0px` });
      elements.forEach((element) => observer.observe(element));
    };

    observeSections();
    window.addEventListener("resize", observeSections);
    return () => {
      window.removeEventListener("resize", observeSections);
      observer.disconnect();
      filterObserver?.disconnect();
    };
  }, []);

  const handleSelect = (
    id: string,
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setOpen(false);
    setActiveId(id);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";

    if (id === "home") {
      const homeEl = document.getElementById("home");
      if (homeEl) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior });
        window.history.replaceState(null, "", "#home");
      }
      return;
    }

    if (id === "about") {
      const heroEl = document.getElementById("home");
      if (heroEl) {
        event.preventDefault();
        window.scrollTo({ top: heroEl.offsetHeight, behavior });
        window.history.replaceState(null, "", "#about");
      }
      return;
    }

    const target = document.getElementById(id);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior, block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <header ref={dock} className={styles.dockNav}>
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={isVisible ? "visible" : "hidden"}
        variants={containerVariants}
        onMouseMove={(event) => {
          if (isVisible && !open) mouseX.set(event.pageX);
        }}
        onMouseLeave={() => mouseX.set(Infinity)}
        aria-label="Main navigation"
        aria-hidden={!isVisible}
        inert={!isVisible}
        className={isVisible ? styles.bar : `${styles.bar} ${styles.isHidden}`}
      >
        <div className={styles.items}>
          {primaryItems.map((item) => (
            <DockItem
              key={item.id}
              item={item}
              mouseX={mouseX}
              isActive={activeId === item.id}
              isVisible={isVisible}
              onSelect={handleSelect}
            />
          ))}
          <button
            ref={trigger}
            type="button"
            className={styles.more}
            aria-expanded={open}
            aria-controls="more-sections"
            data-active={moreActive}
            onClick={() => {
              mouseX.set(Infinity);
              setOpen(value => !value);
            }}
          >
            More <ChevronDown size={15} aria-hidden />
            {moreActive && <span className={styles.dot} aria-hidden />}
          </button>
        </div>
        <div id="more-sections" hidden={!open} className={styles.panel}>
          {moreItems.map(item => (
            <a key={item.id} href={item.href}
              aria-current={activeId === item.id ? "location" : undefined}
              aria-label={item.label}
              onClick={event => handleSelect(item.id, event)}>
              <Image src={`/images/album/thumb/${item.photo}.webp`} alt="" fill />
              <strong>{item.label}</strong>
              <span>{item.description}</span>
            </a>
          ))}
        </div>
      </motion.nav>
    </header>
  );
}
