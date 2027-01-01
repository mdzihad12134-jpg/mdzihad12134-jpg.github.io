import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { siteConfig } from '../data/portfolio';

interface ContactFooterProps {
  onShowToast: (message: string) => void;
  bounceTrigger: number;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ onShowToast, bounceTrigger }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [lastWhatsappLink, setLastWhatsappLink] = useState(siteConfig.whatsappUrl);
  const [isPulsing, setIsPulsing] = useState(false);

  const cardControls = useAnimationControls();
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (bounceTrigger <= 0) return;

    setIsPulsing(true);
    cardControls.stop();
    cardControls.start({
      scale: [1, 1.055, 0.97, 1.03, 0.99, 1],
      y: [0, -24, 6, -12, 2, 0],
      rotate: [0, -0.8, 0.6, -0.35, 0.15, 0],
      transition: {
        duration: 0.85,
        times: [0, 0.22, 0.44, 0.64, 0.82, 1],
        ease: 'easeOut',
      },
    });

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 320);
    const pulseTimer = window.setTimeout(() => {
      setIsPulsing(false);
    }, 1150);

    return () => {
      window.clearTimeout(focusTimer);
      window.clearTimeout(pulseTimer);
    };
  }, [bounceTrigger, cardControls]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.phone);
      onShowToast(`Copied ${siteConfig.phone}`);
    } catch {
      onShowToast(`Phone: ${siteConfig.phone}`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const details = message.trim() || 'I would like to discuss a design project with you.';
    const formattedText = [
      'Hi Jihadul! I have a new project inquiry from your portfolio.',
      '',
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Project Details: ${details}`,
    ].join('\n');

    const waLink = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(formattedText)}`;
    setLastWhatsappLink(waLink);
    setSubmitted(true);
    window.open(waLink, '_blank', 'noopener,noreferrer');
    onShowToast('Opening WhatsApp with your message...');
  };

  return (
    <footer id="contact" className="contact-footer">
      <div className="container">
        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow eyebrow--light">Contact</span>
            <h2 className="contact-title">
              Are You Ready To Start?
              <br />
              Let&apos;s Build Something Iconic
            </h2>
            <p className="contact-copy">
              Share your idea, timeline, or goals. Once you leave your details, I&apos;ll get back
              within 24 hours with next steps and availability.
            </p>

            <div className="contact-quick-row">
              <motion.a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                className="pill-btn pill-btn--white pill-btn--shimmer"
              >
                Chat on WhatsApp
                <span className="pill-btn__icon">
                  <ArrowUpRight size={15} />
                </span>
              </motion.a>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                className="copy-email-btn"
                onClick={handleCopyEmail}
              >
                <Copy size={15} />
                {siteConfig.phone}
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.78, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className={`contact-card ${isPulsing ? 'contact-card--pulse' : ''}`}
              animate={cardControls}
            >
              {submitted ? (
                <div className="contact-success">
                  <div className="contact-success__icon">
                    <Check size={24} />
                  </div>
                  <h4>Ready on WhatsApp</h4>
                  <p>
                    Thanks, {name}! WhatsApp opened with your project details pre-filled — just tap
                    Send to reach Jihadul directly.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
                    <a
                      href={lastWhatsappLink}
                      target="_blank"
                      rel="noreferrer"
                      className="pill-btn pill-btn--cobalt pill-btn--simple"
                    >
                      Open WhatsApp Again
                    </a>
                    <button
                      type="button"
                      className="pill-btn pill-btn--dark pill-btn--simple"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                    >
                      Send another inquiry
                    </button>
                  </div>
                </div>
              ) : (
              <>
                <h3 className="contact-card__heading">
                  Let&apos;s start <span>your project</span> today
                </h3>
                <form className="contact-form" onSubmit={handleSubmit}>
                  <input
                    ref={nameInputRef}
                    className="contact-input"
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <input
                    className="contact-input"
                    type="email"
                    placeholder="Your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <textarea
                    className="contact-input contact-textarea"
                    placeholder="Tell me briefly about your project or goals..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.96 }}
                    className="contact-submit"
                  >
                    <span>Send via WhatsApp</span>
                    <Send size={15} />
                  </motion.button>
                </form>
              </>
              )}
            </motion.div>
          </motion.div>
        </div>

        <div className="footer-watermark" aria-hidden="true">
          {siteConfig.watermarkText}
        </div>

        <div className="footer-bar">
          <div className="footer-pills">
            <a href="#top" className="footer-pill">
              Home
            </a>
            <a href="#work" className="footer-pill">
              Work
            </a>
            <a href="#services" className="footer-pill">
              Services
            </a>
            <a href="#about" className="footer-pill">
              About
            </a>
            <a href="#feedback" className="footer-pill">
              Feedback
            </a>
          </div>

          <div className="footer-info">
            <div>{siteConfig.location}</div>
            <div>{siteConfig.phone}</div>
          </div>

          <div className="footer-socials">
            {siteConfig.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
                <ArrowUpRight size={11} style={{ display: 'inline', marginLeft: 2 }} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
