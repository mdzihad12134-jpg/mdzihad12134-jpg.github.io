import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Quote, Sparkles, Star } from 'lucide-react';
import { feedbacks, siteConfig, skills } from '../data/portfolio';

export const VoicesSection: React.FC = () => {
  return (
    <section id="about" className="voices-section">
      <div className="container">
        {/* About Me — Dedicated Portrait + DECENT Role + Skills */}
        <div className="about-split">
          <motion.div
            className="about-portrait-card"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              className="about-portrait-card__img"
              src={siteConfig.avatarImage}
              alt={siteConfig.ownerName}
            />
            <div className="about-portrait-card__badge">
              <div className="about-portrait-card__name">{siteConfig.ownerName}</div>
              <div className="about-portrait-card__role">{siteConfig.ownerRole}</div>
            </div>
          </motion.div>

          <motion.div
            className="about-copy-col"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.78, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow eyebrow--light">About Me</span>
            <h2 className="voices-header__title">
              Turning Simple Briefs Into
              <br />
              Bold, Scroll-Stopping Design
            </h2>
            <p className="voices-header__copy">{siteConfig.aboutParagraph}</p>

            <div className="about-meta-pills">
              <span className="about-meta-pill">
                <Briefcase size={14} />
                Currently at <strong>{siteConfig.currentCompany}</strong>
              </span>
              <span className="about-meta-pill">
                <MapPin size={14} />
                Chittagong, Bangladesh
              </span>
              <span className="about-meta-pill">
                <Sparkles size={14} />
                Designing since 2024
              </span>
            </div>

            <div className="skills-cloud" aria-label="Core design skills">
              {skills.map((skill, idx) => (
                <motion.span
                  key={skill}
                  className="skill-chip"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -2, borderColor: 'rgba(120, 150, 255, 0.55)' }}
                  transition={{ duration: 0.35, delay: idx * 0.03 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Client Feedback — Clean Typographic Cards (No personal portrait inside feedback) */}
        <div id="feedback" className="feedback-block">
          <motion.div
            className="feedback-header"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div>
              <span className="eyebrow eyebrow--light">Client Feedback</span>
              <h3 className="feedback-header__title">What Brands &amp; Creators Say</h3>
            </div>
            <p className="feedback-header__sub">
              Focused on fast turnaround, crisp visual craft, and designs that fit every brand.
            </p>
          </motion.div>

          <div className="feedback-grid">
            {feedbacks.map((item, idx) => (
              <motion.article
                key={item.id}
                className="feedback-card"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -6 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <div className="feedback-card__top">
                  <span className="feedback-card__tag">{item.tag}</span>
                  <span className="feedback-card__quote-icon" aria-hidden="true">
                    <Quote size={16} />
                  </span>
                </div>

                <div className="feedback-card__stars" aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: item.rating }).map((_, sIdx) => (
                    <Star key={sIdx} size={14} fill="#6d8cff" color="#6d8cff" />
                  ))}
                </div>

                <p className="feedback-card__quote">&ldquo;{item.quote}&rdquo;</p>

                <div className="feedback-card__author">
                  <div className="feedback-card__name">{item.author}</div>
                  <div className="feedback-card__company">{item.company}</div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
