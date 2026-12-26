"use client";

import * as React from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  type Variants,
} from "framer-motion";
import { Menu } from "lucide-react";

const navigationItems = [
  { label: "Home", href: "#home", isActive: true },
  { label: "About Me", href: "#about", isActive: false },
  { label: "Projects", href: "/#projects", isActive: false },
  { label: "Album", href: "#album", isActive: false },
  { label: "Contact", href: "#contact", isActive: false },
];
const EXPAND_SCROLL_THRESHOLD = 80;

/* Ported from the 21st.dev "@larsen66" NavigationMenu reference: a pill
   that springs between expanded (auto width, staggered items) and a
   collapsed 3rem circle where the menu icon pops in late. Width does
   all the work — no CSS transitions fight the spring. */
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
      staggerChildren: 0.07,
      delayChildren: 0.2,
    },
  },
  collapsed: {
    y: 0,
    opacity: 1,
    width: "3rem",
    transition: {
      type: "spring",
      damping: 20,
      stiffness: 300,
      when: "afterChildren",
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

const itemVariants: Variants = {
  expanded: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { type: "spring", damping: 15 },
  },
  collapsed: {
    opacity: 0,
    x: -20,
    scale: 0.95,
    transition: { duration: 0.2 },
  },
};

const collapsedIconVariants: Variants = {
  expanded: {
    opacity: 0,
    scale: 0.8,
    transition: { duration: 0.2 },
  },
  collapsed: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", damping: 15, stiffness: 300, delay: 0.15 },
  },
};

export default function Navbar() {
  const [isExpanded, setExpanded] = React.useState(true);
  const { scrollY } = useScroll();
  const lastScrollY = React.useRef(0);
  const scrollPositionOnCollapse = React.useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY.current;
    if (isExpanded && latest > previous && latest > 150) {
      setExpanded(false);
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

  const handleNavClick = (event: React.MouseEvent) => {
    if (!isExpanded) {
      event.preventDefault();
      setExpanded(true);
    }
  };

  return (
    <header className="home-nav">
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={isExpanded ? "expanded" : "collapsed"}
        variants={containerVariants}
        whileHover={isExpanded ? {} : { scale: 1.1 }}
        whileTap={isExpanded ? {} : { scale: 0.95 }}
        onClick={handleNavClick}
        aria-label="Main navigation"
        className={"home-nav__pill" + (isExpanded ? "" : " is-collapsed")}
      >
        <motion.div
          className="home-nav__items"
          aria-hidden={!isExpanded}
          inert={!isExpanded}
        >
          {navigationItems.map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              variants={itemVariants}
              aria-current={item.isActive ? "page" : undefined}
              onClick={(event) => event.stopPropagation()}
              className={"home-nav__link" + (item.isActive ? " is-active" : "")}
            >
              {item.label}
            </motion.a>
          ))}
        </motion.div>

        <div className="home-nav__collapsed-icon" aria-hidden="true">
          <motion.div
            variants={collapsedIconVariants}
            animate={isExpanded ? "expanded" : "collapsed"}
          >
            <Menu size={22} strokeWidth={1.75} />
          </motion.div>
        </div>
      </motion.nav>
    </header>
  );
}
