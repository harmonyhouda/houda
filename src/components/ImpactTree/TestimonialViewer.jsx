import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import {
  X,
  ZoomIn,
  ZoomOut,
  ChevronRight,
  ChevronLeft,
  Maximize2,
  Minimize2,
} from 'lucide-react';

const TestimonialViewer = ({
  story,
  stories,
  onClose,
  onSelectStory,
}) => {
  const [imageIndex, setImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const lenis = useLenis();

  // Reset image state when switching stories
  useEffect(() => {
    setImageIndex(0);
    setIsZoomed(false);
  }, [story?.id]);

  // Lock body scroll & Lenis, manage focus, and handle keyboard navigation
  useEffect(() => {
    if (!story) return;

    previousFocusRef.current = document.activeElement;
    document.body.style.overflow = 'hidden';
    lenis?.stop();

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        // In RTL, ArrowLeft moves to next story
        handleNextStory();
      } else if (e.key === 'ArrowRight') {
        // In RTL, ArrowRight moves to previous story
        handlePrevStory();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      lenis?.start();
      previousFocusRef.current?.focus?.();
    };
  });

  if (!story) return null;

  const images = story.images || [];
  const currentImage = images[imageIndex] || images[0];
  const currentIndex = stories.findIndex((s) => s.id === story.id);
  const hasMultipleStories = stories.length > 1;
  const hasMultipleImages = images.length > 1;

  const handlePrevStory = () => {
    if (!hasMultipleStories) return;
    const prevIdx = (currentIndex - 1 + stories.length) % stories.length;
    onSelectStory(stories[prevIdx]);
  };

  const handleNextStory = () => {
    if (!hasMultipleStories) return;
    const nextIdx = (currentIndex + 1) % stories.length;
    onSelectStory(stories[nextIdx]);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="harmony-modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="viewer-title"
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
          className={`harmony-viewer-card ${isFullscreen ? 'is-fullscreen' : ''}`}
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 20, scale: 0.97 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 12, scale: 0.98 }
          }
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Header */}
          <div className="viewer-header">
            <div className="viewer-meta">
              <span className="viewer-story-badge" id="viewer-title">
                حكاية من حكايات التحوّل
              </span>
            </div>

            <div className="viewer-actions">
              <button
                type="button"
                className="viewer-icon-btn"
                onClick={() => setIsZoomed((z) => !z)}
                aria-label={isZoomed ? 'تصغير الصورة' : 'تكبير الصورة'}
                title={isZoomed ? 'تصغير الصورة' : 'تكبير الصورة'}
              >
                {isZoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
                <span className="viewer-btn-label">
                  {isZoomed ? 'تصغير' : 'تكبير الصورة'}
                </span>
              </button>

              <button
                type="button"
                className="viewer-icon-btn viewer-fullscreen-btn"
                onClick={() => setIsFullscreen((f) => !f)}
                aria-label={isFullscreen ? 'تصغير النافذة' : 'ملء الشاشة'}
                title={isFullscreen ? 'تصغير النافذة' : 'ملء الشاشة'}
              >
                {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              </button>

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
          </div>

          {/* Screenshot Canvas */}
          <div
            className={`viewer-image-stage ${isZoomed ? 'is-zoomed' : ''}`}
            data-lenis-prevent
          >
            {currentImage && (
              <img
                src={currentImage.src}
                alt={currentImage.alt || 'شهادة مشاركة مع هدى هارموني'}
                className="viewer-screenshot-img"
                onClick={() => setIsZoomed((z) => !z)}
              />
            )}
          </div>

          {/* Multi-screenshot switcher (when a story has > 1 screenshot) */}
          {hasMultipleImages && (
            <div className="viewer-image-pager">
              <button
                type="button"
                className="pager-btn"
                onClick={() =>
                  setImageIndex((i) => (i - 1 + images.length) % images.length)
                }
                aria-label="الصورة السابقة"
              >
                <ChevronRight size={16} />
              </button>
              <span className="pager-counter">
                {imageIndex + 1} / {images.length}
              </span>
              <button
                type="button"
                className="pager-btn"
                onClick={() => setImageIndex((i) => (i + 1) % images.length)}
                aria-label="الصورة التالية"
              >
                <ChevronLeft size={16} />
              </button>
            </div>
          )}

          {/* Footer: Story Navigation */}
          <div className="viewer-footer">
            <button
              type="button"
              className="viewer-nav-btn"
              onClick={handlePrevStory}
              disabled={!hasMultipleStories}
            >
              <ChevronRight size={18} />
              <span>الحكاية السابقة</span>
            </button>

            <span className="viewer-story-counter">
              {currentIndex + 1} / {stories.length}
            </span>

            <button
              type="button"
              className="viewer-nav-btn"
              onClick={handleNextStory}
              disabled={!hasMultipleStories}
            >
              <span>الحكاية التالية</span>
              <ChevronLeft size={18} />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TestimonialViewer;
