import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { Project, projects } from '../data/portfolio';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onSelectProject,
}) => {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const currentIndex = project ? projects.findIndex((p) => p.id === project.id) : -1;
  const nextProject =
    currentIndex >= 0 ? projects[(currentIndex + 1) % projects.length] : projects[0];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close case study"
            >
              <X size={18} />
            </button>

            <div className="modal-scroll">
              <div className="modal-hero-img">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="modal-body">
              <div className="modal-head">
                <div>
                  <span className="eyebrow eyebrow--dark">
                    Case Study {project.index} · {project.category}
                  </span>
                  <h2 id="modal-project-title" className="modal-title">
                    {project.title}
                  </h2>
                  <p className="modal-subtitle">{project.summary}</p>
                </div>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn pill-btn--cobalt"
                >
                  View on Behance
                  <span className="pill-btn__icon" style={{ background: '#fff', color: '#0e1e6c' }}>
                    <ArrowUpRight size={15} />
                  </span>
                </a>
              </div>

              <div className="modal-meta-grid">
                <div>
                  <div className="modal-meta-label">Client</div>
                  <div className="modal-meta-value">{project.client}</div>
                </div>
                <div>
                  <div className="modal-meta-label">Role</div>
                  <div className="modal-meta-value">{project.role}</div>
                </div>
                <div>
                  <div className="modal-meta-label">Timeline</div>
                  <div className="modal-meta-value">{project.duration}</div>
                </div>
                <div>
                  <div className="modal-meta-label">Year</div>
                  <div className="modal-meta-value">{project.year}</div>
                </div>
              </div>

              <div className="modal-metrics">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="modal-metric-box">
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>

              <div className="modal-narrative">
                <div>
                  <h4>The Challenge</h4>
                  <p>{project.challenge}</p>
                </div>
                <div>
                  <h4>The Solution</h4>
                  <p>{project.solution}</p>
                </div>
              </div>

              <div className="modal-deliverables">
                {project.deliverables.map((item) => (
                  <span key={item} className="modal-deliverable">
                    {item}
                  </span>
                ))}
              </div>

              <div className="modal-footer-nav">
                <button
                  type="button"
                  className="pill-btn pill-btn--dark pill-btn--simple"
                  onClick={onClose}
                >
                  Back to Archive
                </button>

                <button
                  type="button"
                  className="pill-btn pill-btn--white"
                  style={{ border: '1px solid rgba(10,16,38,0.12)' }}
                  onClick={() => onSelectProject(nextProject)}
                >
                  Next: {nextProject.title}
                  <span className="pill-btn__icon">
                    <ArrowRight size={15} />
                  </span>
                </button>
              </div>
            </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
