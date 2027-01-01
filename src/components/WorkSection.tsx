import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { categories, Project, ProjectCategory, projects, siteConfig } from '../data/portfolio';

interface WorkSectionProps {
  onSelectProject: (project: Project) => void;
}

const ProjectCard: React.FC<{
  project: Project;
  spanClass: string;
  idx: number;
  onSelect: (project: Project) => void;
}> = ({ project, spanClass, idx, onSelect }) => {
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setGlare({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.article
      className={`project-card ${spanClass}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      whileTap={{ scale: 0.985 }}
      transition={{
        duration: 0.5,
        delay: Math.min((idx % 2) * 0.08, 0.16),
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMove}
      onMouseLeave={() => setGlare((prev) => ({ ...prev, active: false }))}
      onClick={() => onSelect(project)}
    >
      <div
        className="project-card__glare"
        style={{
          opacity: glare.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${glare.x}% ${glare.y}%, rgba(45, 76, 255, 0.12), transparent 65%)`,
        }}
      />
      <div className="project-card__media">
        <img src={project.image} alt={project.title} loading="lazy" />
      </div>

      <div className="project-card__body">
        <div className="project-card__top">
          <div>
            <span className="project-card__index">
              {project.index} / {project.year} · {project.category}
            </span>
            <h3 className="project-card__title">{project.title}</h3>
            <p className="project-card__subtitle">{project.subtitle}</p>
          </div>
          <span className="project-card__cta" aria-hidden="true">
            <ArrowUpRight size={19} strokeWidth={2} />
          </span>
        </div>

        <div className="project-card__footer">
          <span>{project.client}</span>
          <span className="project-card__metrics-inline">
            {project.metrics[0]?.value} {project.metrics[0]?.label}
          </span>
        </div>
      </div>
    </motion.article>
  );
};

export const WorkSection: React.FC<WorkSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="work" className="work-section">
      <div className="container">
        <motion.div
          className="work-header"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <span className="eyebrow eyebrow--dark">Selected Work · From Behance</span>
            <h2 className="work-header__title">Designs Built For Clarity &amp; Impact</h2>
          </div>
          <p className="work-header__desc">
            Real social media campaigns, product visuals, ad creatives, and thumbnails synced from
            my Behance portfolio. Click any card to view project details.
          </p>
        </motion.div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`filter-pill ${isActive ? 'filter-pill--active' : ''}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFilterBg"
                    className="filter-pill__bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        <div className="projects-grid">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className="projects-grid"
              style={{ gridColumn: '1 / -1' }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              {filteredProjects.map((project, idx) => {
                const spanClass =
                  activeCategory !== 'All'
                    ? 'project-card--half'
                    : project.span === 'wide'
                      ? 'project-card--wide'
                      : project.span === 'half'
                        ? 'project-card--half'
                        : '';
                return (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    spanClass={spanClass}
                    idx={idx}
                    onSelect={onSelectProject}
                  />
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 48 }}>
          <motion.a
            href={siteConfig.behanceUrl}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            className="pill-btn pill-btn--dark pill-btn--shimmer"
          >
            View All 14 Projects on Behance
            <span className="pill-btn__icon">
              <ArrowUpRight size={15} />
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
};
