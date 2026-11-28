import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { X } from 'lucide-react';
import ProgramFilter from './ProgramFilter';

const TestimonialGallery = ({
  isOpen,
  stories,
  programs,
  activeProgram,
  totalCount,
  onFilterChange,
  onSelectStory,
  onClose,
}) => {
  const closeBtnRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = 'hidden';
    lenis?.stop();

    const timer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [isOpen, lenis, onClose]);

  if (!isOpen) return null;

  const filteredStories =
    activeProgram === 'ALL'
      ? stories
      : stories.filter((s) => s.program === activeProgram);

  return (
    <AnimatePresence>
      <motion.div
        className="harmony-modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="gallery-modal-title"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: shouldReduceMotion ? 0.1 : 0.25 }}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        data-lenis-prevent
      >
        <motion.div
          className="harmony-gallery-modal"
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 24, scale: 0.98 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="gallery-modal-header">
            <div>
              <span className="gallery-eyebrow">THE HARMONY TREE</span>
              <h3 id="gallery-modal-title" className="gallery-modal-title">
                جميع حكايات الأثر
              </h3>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              className="viewer-close-btn"
              onClick={onClose}
              aria-label="إغلاق"
              title="إغلاق"
            >
              <X size={20} />
            </button>
          </div>

          <div className="gallery-filter-wrap">
            <ProgramFilter
              programs={programs}
              activeProgram={activeProgram}
              totalCount={totalCount}
              onChange={onFilterChange}
            />
          </div>

          <div className="gallery-grid-scroll" data-lenis-prevent>
            <div className="gallery-cards-grid">
              {filteredStories.map((story) => {
                const thumb = story.images?.[0];
                return (
                  <button
                    key={story.id}
                    type="button"
                    className="gallery-story-card"
                    onClick={() => {
                      onClose();
                      onSelectStory(story);
                    }}
                  >
                    {thumb && (
                      <div className="gallery-card-img-wrap">
                        <img
                          src={thumb.src}
                          alt={thumb.alt || 'حكاية مشاركة'}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    )}
                    <div className="gallery-card-meta">
                      <span className="gallery-card-program">
                        {story.program || 'حكاية تحوّل'}
                      </span>
                      {story.images?.length > 1 && (
                        <span className="gallery-card-count">
                          {story.images.length} صور
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TestimonialGallery;
