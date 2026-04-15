import Link from 'next/link';
import { motion } from 'framer-motion';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';
import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const storedTheme = window.localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const activeTheme = storedTheme || (prefersDark ? 'dark' : 'light');
    const darkMode = activeTheme === 'dark';
    // eslint-disable-next-line react/no-did-mount-set-state
    setIsDark(darkMode);
    document.documentElement.classList.toggle('dark', darkMode);
  }, []);

  const handleThemeToggle = useCallback(() => {
    const nextMode = !isDark;
    setIsDark(nextMode);
    document.documentElement.classList.toggle('dark', nextMode);
    window.localStorage.setItem('theme', nextMode ? 'dark' : 'light');
  }, [isDark]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`${styles.navbar} glass neon-glow`}
    >
      <div className={`${styles.navContainer} max-w-7xl mx-auto`}>
        <div className={`${styles.navContent}`}>
          <motion.div whileHover={{ scale: 1.05 }} className={styles.logo}>
            <Link href="/">Mohamed Adaze</Link>
          </motion.div>

          <div className={styles.navLinks}>
            {[
              { href: '/', label: 'Accueil' },
              { href: '/about', label: 'À propos' },
              { href: '/projects', label: 'Projets' },
              { href: '/contact', label: 'Contact' },
            ].map((link) => (
              <motion.div
                key={link.href}
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={styles.navLink}
              >
                <Link href={link.href}>{link.label}</Link>
              </motion.div>
            ))}
            <motion.button
              type="button"
              className={styles.themeToggle}
              whileHover={{ rotate: 180, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleThemeToggle}
              aria-label="Changer le thème"
            >
              {isDark ? <Moon size={20} /> : <Sun size={20} />}
            </motion.button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={styles.hamburger}
              aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={styles.mobileMenu}
          >
            <div className="space-y-2">
              {[
                { href: '/', label: 'Accueil' },
                { href: '/about', label: 'À propos' },
                { href: '/projects', label: 'Projets' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <motion.div
                  key={link.href}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className={styles.mobileLink}
                >
                  <Link href={link.href} onClick={() => setIsOpen(false)}>
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
