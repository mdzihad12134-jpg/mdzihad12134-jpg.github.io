import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Project, projects, siteConfig } from '../data/portfolio';

interface HeroProps {
  onSelectProject: (project: Project) => void;
}

const MaskedLine: React.FC<{
  text: string;
  accent?: boolean;
  baseDelay: number;
}> = ({ text, accent, baseDelay }) => {
  const words = text.split(' ');
  return (
    <span className="hero__line">
      {words.map((word, idx) => (
        <span className="hero__word-mask" key={`${word}-${idx}`}>
          <motion.span
            className={`hero__word ${accent ? 'hero__title-accent' : ''}`}
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.78,
              delay: baseDelay + idx * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

export const Hero: React.FC<HeroProps> = ({ onSelectProject }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [spot, setSpot] = useState({ x: 50, y: 30, active: false });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Gentle positive downward settle keeps all 3 cards fully framed inside hero padding (never clipped)
  const deckY = useTransform(scrollYProgress, [0, 1], [0, 22]);
  const pillLeftX = useTransform(scrollYProgress, [0, 1], [0, -26]);
  const pillRightX = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 38]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.3]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouse({ x: nx, y: ny });
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const featuredLeft = projects[1]; // Tech & Gadget Retail Campaign
  const featuredCenter = projects[0]; // Anker Soundcore Liberty 5
  const featuredRight = projects[2]; // Shell Motor Oil Campaign

  return (
    <section
      id="top"
      ref={sectionRef}
      className="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
    >
      <div className="hero__fluted" />
      <div
        className="hero__spotlight"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, rgba(92, 128, 255, 0.24), transparent 68%)`,
        }}
      />
      <motion.div
        className="hero__orb hero__orb--one"
        animate={{ scale: [1, 1.09, 1], x: ['-50%', '-47%', '-50%'] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="hero__orb hero__orb--two"
        animate={{ y: [0, -24, 0], opacity: [0.45, 0.72, 0.45] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="hero__orb hero__orb--three"
        animate={{ y: [0, 22, 0], opacity: [0.4, 0.65, 0.4] }}
        transition={{ duration: 9.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container">
        <motion.div className="hero__content" style={{ y: textY, opacity: textOpacity }}>
          <motion.div
            className="hero__badge"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src={siteConfig.avatarImage}
              alt={siteConfig.ownerName}
              style={{
                width: 24,
                height: 24,
                borderRadius: '50%',
                objectFit: 'cover',
                objectPosition: 'top center',
                border: '1.5px solid rgba(255,255,255,0.65)',
              }}
            />
            <span className="hero__badge-dot" />
            <span>{siteConfig.availability}</span>
          </motion.div>

          <h1 className="hero__title">
            <MaskedLine text={siteConfig.heroHeadlineLine1} baseDelay={0.12} />
            <MaskedLine text={siteConfig.heroHeadlineLine2} accent baseDelay={0.32} />
          </h1>

          <motion.p
            className="hero__subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
          >
            {siteConfig.heroSubtitle}
          </motion.p>

          <motion.div
            className="hero__cta-row"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.56, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.a
              href="#work"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              className="pill-btn pill-btn--white pill-btn--shimmer"
            >
              View Selected Work
              <span className="pill-btn__icon">
                <ArrowUpRight size={16} strokeWidth={2.2} />
              </span>
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div className="hero-deck" style={{ y: deckY }}>
          <motion.span
            className="hero-float-pill hero-float-pill--left"
            style={{ x: pillLeftX }}
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            {siteConfig.heroFloatLeft}
          </motion.span>
          <motion.span
            className="hero-float-pill hero-float-pill--right"
            style={{ x: pillRightX }}
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            {siteConfig.heroFloatRight}
          </motion.span>

          {/* Left Glass Card */}
          <motion.div
            className="hero-card hero-card--side"
            initial={{ opacity: 0, y: 48 }}
            animate={{
              opacity: 1,
              y: 0,
              rotateY: mouse.x * 5,
              rotateX: -mouse.y * 4,
            }}
            whileHover={{ y: -8 }}
            transition={{
              opacity: { duration: 0.85, delay: 0.45 },
              y: { type: 'spring', stiffness: 210, damping: 24 },
              rotateY: { type: 'spring', stiffness: 120, damping: 20 },
              rotateX: { type: 'spring', stiffness: 120, damping: 20 },
            }}
            onClick={() => onSelectProject(featuredLeft)}
          >
            <div className="hero-card__meta">
              <span className="hero-card__tag">{featuredLeft.category}</span>
              <span className="hero-card__arrow">
                <ArrowUpRight size={14} />
              </span>
            </div>
            <div className="hero-card__title">{featuredLeft.title}</div>
            <div className="hero-card__img-wrap">
              <img src={featuredLeft.image} alt={featuredLeft.title} />
            </div>
          </motion.div>

          {/* Center Featured White Card */}
          <motion.div
            className="hero-card hero-card--center"
            initial={{ opacity: 0, y: 60 }}
            animate={{
              opacity: 1,
              y: 0,
              rotateY: mouse.x * 6,
              rotateX: -mouse.y * 5,
            }}
            whileHover={{ y: -10 }}
            transition={{
              opacity: { duration: 0.9, delay: 0.36 },
              y: { type: 'spring', stiffness: 210, damping: 24 },
              rotateY: { type: 'spring', stiffness: 120, damping: 20 },
              rotateX: { type: 'spring', stiffness: 120, damping: 20 },
            }}
            onClick={() => onSelectProject(featuredCenter)}
          >
            <div className="hero-card__meta">
              <span className="hero-card__tag">Featured · {featuredCenter.year}</span>
              <span className="hero-card__arrow">
                <ArrowUpRight size={15} />
              </span>
            </div>
            <div className="hero-card__title">{featuredCenter.title}</div>
            <div className="hero-card__img-wrap">
              <img src={featuredCenter.image} alt={featuredCenter.title} />
            </div>
          </motion.div>

          {/* Right Glass Card */}
          <motion.div
            className="hero-card hero-card--side"
            initial={{ opacity: 0, y: 48 }}
            animate={{
              opacity: 1,
              y: 0,
              rotateY: mouse.x * 5,
              rotateX: -mouse.y * 4,
            }}
            whileHover={{ y: -8 }}
            transition={{
              opacity: { duration: 0.85, delay: 0.52 },
              y: { type: 'spring', stiffness: 210, damping: 24 },
              rotateY: { type: 'spring', stiffness: 120, damping: 20 },
              rotateX: { type: 'spring', stiffness: 120, damping: 20 },
            }}
            onClick={() => onSelectProject(featuredRight)}
          >
            <div className="hero-card__meta">
              <span className="hero-card__tag">{featuredRight.category}</span>
              <span className="hero-card__arrow">
                <ArrowUpRight size={14} />
              </span>
            </div>
            <div className="hero-card__title">{featuredRight.title}</div>
            <div className="hero-card__img-wrap">
              <img src={featuredRight.image} alt={featuredRight.title} />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
