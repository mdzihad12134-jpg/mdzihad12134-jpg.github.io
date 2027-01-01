import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../data/portfolio';

interface NavbarProps {
  onJumpToContact: (e?: React.MouseEvent) => void;
}

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Feedback', href: '#feedback' },
];

export const Navbar: React.FC<NavbarProps> = ({ onJumpToContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      >
        <div className="container navbar__inner">
          <a href="#top" className="navbar__brand" aria-label={siteConfig.brandName}>
            <motion.img
              src="/images/jihadul-white.jpg"
              alt={siteConfig.ownerName}
              className="navbar__avatar"
              whileHover={{ scale: 1.1, rotate: -4 }}
              transition={{ type: 'spring', stiffness: 360, damping: 18 }}
            />
            <span>{siteConfig.brandName}</span>
          </a>

          <nav className="navbar__links" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="navbar__link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <motion.a
              href="#contact"
              onClick={onJumpToContact}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="pill-btn pill-btn--white pill-btn--shimmer"
            >
              Let&apos;s Talk
              <span className="pill-btn__icon">
                <ArrowUpRight size={16} strokeWidth={2.2} />
              </span>
            </motion.a>
            <button
              type="button"
              className="navbar__menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mobile-menu"
          >
            {navLinks.map((link, idx) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="mobile-menu__link"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </motion.a>
            ))}
            <a
              href="#contact"
              className="pill-btn pill-btn--white"
              onClick={(e) => {
                setMenuOpen(false);
                onJumpToContact(e);
              }}
            >
              Let&apos;s Talk
              <span className="pill-btn__icon">
                <ArrowUpRight size={16} />
              </span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
