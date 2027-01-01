import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { services } from '../data/portfolio';

interface ServicesSectionProps {
  onJumpToContact: (e?: React.MouseEvent) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onJumpToContact }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + services.length) % services.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % services.length);
  };

  return (
    <section id="services" className="services-section">
      <div className="container">
        <motion.div
          className="services-header"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow eyebrow--light">Services</span>

          <h2 className="services-header__title">
            Unleashing The
            <br />
            Potential Of Your
            <br />
            Brand Visuals
          </h2>

          <div className="services-header__side">
            <p className="services-header__desc">
              From social media campaigns to bold product visuals and thumbnails, I craft designs
              that stop the scroll, build trust, and convert audiences.
            </p>
            <div className="services-nav">
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                className="circle-nav-btn circle-nav-btn--outline"
                onClick={handlePrev}
                aria-label="Previous service"
              >
                <ArrowLeft size={18} />
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                className="circle-nav-btn circle-nav-btn--solid"
                onClick={handleNext}
                aria-label="Next service"
              >
                <ArrowRight size={18} />
              </motion.button>
            </div>
          </div>
        </motion.div>

        <div className="services-grid">
          {services.map((service, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.article
                key={service.id}
                layout
                className={`service-card ${isActive ? 'service-card--active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  layout: { type: 'spring', stiffness: 260, damping: 28 },
                  duration: 0.55,
                  delay: idx * 0.05,
                }}
              >
                <div>
                  <span className="service-card__index">{service.index}</span>
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__desc">
                    {isActive ? service.fullDesc : service.shortDesc}
                  </p>

                  {isActive && (
                    <motion.div
                      className="service-card__tags"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.08 }}
                    >
                      {service.deliverables.map((item) => (
                        <span key={item} className="service-card__tag">
                          {item}
                        </span>
                      ))}
                    </motion.div>
                  )}
                </div>

                <div className="service-card__footer">
                  <motion.a
                    href="#contact"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.94 }}
                    className={`pill-btn ${isActive ? 'pill-btn--dark' : 'pill-btn--white'}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onJumpToContact(e);
                    }}
                  >
                    {service.ctaLabel}
                    <span className="pill-btn__icon">
                      <ArrowUpRight size={15} />
                    </span>
                  </motion.a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
