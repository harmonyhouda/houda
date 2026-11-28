import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TREE_ARTWORK } from './treeLayout';

const TreeArtwork = ({ isInView }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="tree-artwork-layer">
      {/* Subtle circular halo behind canopy */}
      <motion.div
        className="tree-canopy-halo"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: shouldReduceMotion ? 0.2 : 1.5, delay: 0.15 }}
      />

      {/* Warm champagne-gold illumination around roots */}
      <motion.div
        className="tree-root-aura"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
        transition={{ duration: shouldReduceMotion ? 0.2 : 1.2, delay: 0.3 }}
      />

      {/* Subtle upward light breath through the trunk */}
      {!shouldReduceMotion && (
        <motion.div
          className="tree-trunk-light"
          aria-hidden="true"
          initial={{ opacity: 0, y: 20 }}
          animate={
            isInView
              ? { opacity: [0.18, 0.48, 0.18], y: [10, -14, 10] }
              : { opacity: 0 }
          }
          transition={{
            duration: 7,
            delay: 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      )}

      {/* Primary Tree of Life artwork — blended seamlessly without rectangular edges */}
      <motion.img
        src={TREE_ARTWORK.src}
        alt={TREE_ARTWORK.alt}
        width={TREE_ARTWORK.width}
        height={TREE_ARTWORK.height}
        loading="lazy"
        decoding="async"
        draggable="false"
        className="tree-artwork-img"
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }}
        transition={{
          duration: shouldReduceMotion ? 0.2 : 1.15,
          ease: [0.16, 1, 0.3, 1],
        }}
      />
    </div>
  );
};

export default TreeArtwork;
