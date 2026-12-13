import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { links } from "../config/links";
import styles from "./Header.module.css";

const agentsIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m10 3.5 1.8 5.7 5.7 1.8-5.7 1.8-1.8 5.7-1.8-5.7L2.5 11l5.7-1.8L10 3.5ZM19 3v6m-3-3h6m-3 9v4m-2-2h4" />
  </svg>
);

const downloadIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3v11m-4-4 4 4 4-4M5 15v4a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-4" />
  </svg>
);

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className={`${styles.header} ${isScrolled || isMobileMenuOpen ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <img src="/images/app-icon.png" alt="Loungebird" className={styles.logoIcon} />
          <span className={styles.logoText}>Loungebird</span>
        </Link>

        <nav className={styles.nav}>
          {isHome && (
            <a href="/#features" className={styles.navLink}>
              Features
            </a>
          )}
          <div className={styles.navActions}>
            <NavLink to="/agents" end className={`${styles.actionButton} ${styles.agentsButton}`}>
              {agentsIcon}
              AI Agents
            </NavLink>
            <a
              href={links.appStore}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.actionButton} ${styles.downloadButton}`}
            >
              {downloadIcon}
              Download
            </a>
          </div>
        </nav>

        <button className={styles.mobileMenuButton} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle menu">
          <span className={`${styles.hamburger} ${isMobileMenuOpen ? styles.open : ""}`}>
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            className={styles.mobileMenu}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {isHome && (
              <a href="/#features" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                Features
              </a>
            )}
            <NavLink
              to="/agents"
              end
              className={`${styles.actionButton} ${styles.agentsButton} ${styles.mobileAction}`}
              onClick={closeMobileMenu}
            >
              {agentsIcon}
              AI Agents
            </NavLink>
            <a
              href={links.appStore}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.actionButton} ${styles.downloadButton} ${styles.mobileAction}`}
              onClick={closeMobileMenu}
            >
              {downloadIcon}
              Download on the App Store
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
