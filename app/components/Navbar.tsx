"use client";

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
import { Home, User, FolderKanban, Images, Mail, Menu } from "lucide-react";

const navigationItems = [
  { label: "Home", href: "#home", id: "home", icon: Home },
  { label: "About Me", href: "#about", id: "about", icon: User },
  { label: "Projects", href: "/#projects", id: "projects", icon: FolderKanban },
  { label: "Album", href: "#album", id: "album", icon: Images },
  { label: "Contact", href: "#contact", id: "contact", icon: Mail },
];

const EXPAND_SCROLL_THRESHOLD = 80;

const containerVariants: Variants = {
  expanded: {
    y: 0,
    opacity: 1,
    width: "auto",
    transition: {
      y: { type: "spring", damping: 18, stiffness: 250 },
      opacity: { duration: 0.3 },
      type: "spring",
      damping: 20,
      stiffness: 300,
      staggerChildren: 0.06,
      delayChildren: 0.15,
    },
  },
  collapsed: {
    y: 0,
    opacity: 1,
    width: "3.25rem",
    transition: {
      type: "spring",
      damping: 20,
      stiffness: 300,
      when: "afterChildren",
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
};

const itemVariants: Variants = {
  expanded: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", damping: 15 },
  },
  collapsed: {
    opacity: 0,
    scale: 0.75,
    transition: { duration: 0.18 },
  },
};

const collapsedIconVariants: Variants = {
  expanded: {
    opacity: 0,
    scale: 0.8,
    transition: { duration: 0.18 },
  },
  collapsed: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", damping: 15, stiffness: 300, delay: 0.15 },
  },
};

type DockItemProps = {
  item: (typeof navigationItems)[number];
  mouseX: MotionValue<number>;
  isActive: boolean;
  isExpanded: boolean;
  onSelect: (id: string, event: React.MouseEvent<HTMLAnchorElement>) => void;
};

function DockItem({ item, mouseX, isActive, isExpanded, onSelect }: DockItemProps) {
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
      variants={itemVariants}
      style={isExpanded ? { width: size, height: size, y } : undefined}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(item.id, event);
      }}
      className={"dock-nav__item" + (isActive ? " is-active" : "")}
    >
      <Icon className="dock-nav__icon" strokeWidth={1.85} />
      {isActive && <span className="dock-nav__dot" aria-hidden="true" />}
    </motion.a>
  );
}

/**
 * Icon-only Dock navigation (adapted from 21st.dev "@ruixen.ui/components/dock")
 * with the scroll-based collapse/expand pill animation.
 */
export default function Navbar() {
  const [isExpanded, setExpanded] = React.useState(true);
  const [activeId, setActiveId] = React.useState("home");
  const mouseX = useMotionValue(Infinity);
  const { scrollY } = useScroll();
  const lastScrollY = React.useRef(0);
  const scrollPositionOnCollapse = React.useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY.current;
    if (isExpanded && latest > previous && latest > 150) {
      setExpanded(false);
      mouseX.set(Infinity);
      scrollPositionOnCollapse.current = latest;
    } else if (
      !isExpanded &&
      latest < previous &&
      scrollPositionOnCollapse.current - latest > EXPAND_SCROLL_THRESHOLD
    ) {
      setExpanded(true);
    }
    lastScrollY.current = latest;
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

  const handleNavClick = (event: React.MouseEvent) => {
    if (!isExpanded) {
      event.preventDefault();
      setExpanded(true);
    }
  };

  return (
    <header className="home-nav dock-nav">
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={isExpanded ? "expanded" : "collapsed"}
        variants={containerVariants}
        whileHover={isExpanded ? {} : { scale: 1.08 }}
        whileTap={isExpanded ? {} : { scale: 0.95 }}
        onClick={handleNavClick}
        onMouseMove={(event) => {
          if (isExpanded) mouseX.set(event.pageX);
        }}
        onMouseLeave={() => mouseX.set(Infinity)}
        aria-label="Main navigation"
        className={"dock-nav__bar" + (isExpanded ? "" : " is-collapsed")}
      >
        <motion.div
          className="dock-nav__items"
          aria-hidden={!isExpanded}
          inert={!isExpanded}
        >
          {navigationItems.map((item) => (
            <DockItem
              key={item.id}
              item={item}
              mouseX={mouseX}
              isActive={activeId === item.id}
              isExpanded={isExpanded}
              onSelect={handleSelect}
            />
          ))}
        </motion.div>

        <div className="dock-nav__collapsed-icon" aria-hidden="true">
          <motion.div
            variants={collapsedIconVariants}
            animate={isExpanded ? "expanded" : "collapsed"}
          >
            <Menu size={20} strokeWidth={1.85} />
          </motion.div>
        </div>
      </motion.nav>
    </header>
  );
}
