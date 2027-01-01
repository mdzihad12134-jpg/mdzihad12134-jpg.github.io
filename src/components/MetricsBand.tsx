import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { metrics } from '../data/portfolio';

const AnimatedCounter: React.FC<{ target: number; suffix: string }> = ({ target, suffix }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const startTime = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <div ref={ref} className="metric-item__value">
      {count.toLocaleString()}
      {suffix}
    </div>
  );
};

export const MetricsBand: React.FC = () => {
  return (
    <section className="metrics-band" aria-label="Impact highlights">
      <div className="metrics-band__glow" />
      <div className="container">
        <div className="metrics-grid">
          {metrics.map((item, index) => (
            <motion.div
              key={item.label}
              className="metric-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.65, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <AnimatedCounter target={item.value} suffix={item.suffix} />
              <div className="metric-item__label">{item.label}</div>
              <div className="metric-item__detail">{item.detail}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
