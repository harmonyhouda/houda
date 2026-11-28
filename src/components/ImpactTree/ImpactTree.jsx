import React, { useMemo, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import testimonialsData from '../../data/testimonials.json';
import { assignMarkersToStories, TREE_ARTWORK } from './treeLayout';
import TreeArtwork from './TreeArtwork';
import TreeOverlay from './TreeOverlay';
import AmbientParticles from './AmbientParticles';
import TestimonialViewer from './TestimonialViewer';
import './ImpactTree.css';

const ImpactTree = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const isActiveViewport = useInView(sectionRef, { amount: 0.05 });
  const shouldReduceMotion = useReducedMotion();

  const [selectedStory, setSelectedStory] = useState(null);

  const storiesWithMarkers = useMemo(
    () => assignMarkersToStories(testimonialsData),
    []
  );

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="impact-tree-section"
      aria-labelledby="harmony-tree-heading"
    >
      {/* Celestial Midnight atmospheric layers & translucent purple silk waves */}
      <div className="impact-celestial-bg" aria-hidden="true">
        <div className="impact-star-field" />
        <div className="impact-nebula-glow" />
        <div className="impact-bg-glow impact-bg-glow-gold" />
        <div className="impact-bg-glow impact-bg-glow-plum" />
        <div className="impact-silk-wave impact-silk-wave-left" />
        <div className="impact-silk-wave impact-silk-wave-right" />
        <div className="impact-edge-depth" />
        <div className="impact-shimmer" style={{ top: '14%', left: '12%', animationDelay: '0s' }} />
        <div className="impact-shimmer" style={{ top: '38%', right: '14%', animationDelay: '2.5s' }} />
        <div className="impact-shimmer" style={{ bottom: '20%', left: '20%', animationDelay: '5s' }} />
      </div>

      <div className="impact-tree-container">
        {/* 1-4. Eyebrow, Large Heading, Subtitle & Description */}
        <motion.header
          className="impact-tree-header"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="impact-eyebrow-line-wrap" dir="ltr">
            <span className="impact-eyebrow-line" aria-hidden="true" />
            <span className="impact-eyebrow-text">THE HARMONY TREE</span>
            <span className="impact-eyebrow-line" aria-hidden="true" />
          </div>

          <h2 id="harmony-tree-heading" className="impact-main-title">
            <span className="impact-title-ivory">شجرة </span>
            <span className="impact-title-accent">الأثر</span>
          </h2>

          <p className="impact-subtitle">لكل روح حكاية، ولكل رحلة أثر.</p>

          <p className="impact-description">
            هنا تنمو حكايات من اختاروا أن يعودوا إلى ذواتهم، وكل ورقة تحمل
            جزءًا من رحلتهم نحو التحوّل.
          </p>

          <p className="impact-clickable-cue">
            <span className="cue-orb-dot" aria-hidden="true" />
            <span>المس أي ثمرة مضيئة على الشجرة لقراءة الحكاية</span>
          </p>
        </motion.header>

        {/* Large Immersive Tree Centerpiece */}
        <div className="impact-tree-stage-wrap">
          <div
            className="impact-tree-stage"
            style={{ aspectRatio: TREE_ARTWORK.aspectRatio }}
          >
            <TreeArtwork isInView={isInView} />
            <AmbientParticles isActive={isActiveViewport && !selectedStory} />
            <TreeOverlay
              stories={storiesWithMarkers}
              activeProgram="ALL"
              selectedStoryId={selectedStory?.id || null}
              isTreeInView={isInView}
              onSelectStory={setSelectedStory}
            />
          </div>
        </div>
      </div>

      {/* Screenshot Story Viewer Modal */}
      {selectedStory && (
        <TestimonialViewer
          story={selectedStory}
          stories={storiesWithMarkers}
          onClose={() => setSelectedStory(null)}
          onSelectStory={setSelectedStory}
        />
      )}
    </section>
  );
};

export default ImpactTree;
