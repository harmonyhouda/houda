import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const StoryMarker = ({
  story,
  isSelected,
  isDimmed,
  isTreeInView,
  onSelect,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const { slot } = story;

  const labelText = 'حكاية من حكايات التحوّل — اضغط للعرض';

  return (
    <motion.div
      className={`story-marker-anchor ${isDimmed ? 'is-dimmed' : ''} ${
        isSelected ? 'is-selected' : ''
      }`}
      style={{
        left: `${slot.x}%`,
        top: `${slot.y}%`,
      }}
      initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.35 }}
      animate={
        isTreeInView
          ? {
              opacity: isDimmed ? 0.2 : 1,
              scale: isDimmed ? 0.78 : 1,
            }
          : { opacity: 0, scale: 0.35 }
      }
      transition={{
        duration: shouldReduceMotion ? 0.2 : 0.65,
        delay: shouldReduceMotion ? 0 : 0.45 + slot.delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <button
        type="button"
        className={`story-marker-btn variant-${slot.variant} size-${slot.size} ${
          isSelected ? 'is-selected' : ''
        }`}
        onClick={() => onSelect(story)}
        aria-label={labelText}
        aria-pressed={isSelected}
      >
        {/* Soft outer asynchronous breathing halo */}
        {!shouldReduceMotion && !isDimmed && (
          <motion.span
            className="marker-halo"
            aria-hidden="true"
            animate={{
              scale: isSelected ? [1, 1.55, 1] : [1, 1.38, 1],
              opacity: isSelected ? [0.7, 1, 0.7] : [0.48, 0.9, 0.48],
            }}
            transition={{
              duration: isSelected ? 2.2 : 2.9 + ((slot.x * 7) % 19) * 0.12,
              delay: ((slot.y * 3) % 11) * 0.22,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        )}

        {/* Luminous Testimonial Fruit (Golden or Amethyst Pearl) */}
        <motion.span
          className="marker-orb"
          aria-hidden="true"
          animate={
            shouldReduceMotion || isDimmed
              ? undefined
              : {
                  scale: isSelected ? [1.08, 1.15, 1.08] : [1, 1.08, 1],
                }
          }
          transition={{
            duration: 3.1 + ((slot.y * 5) % 13) * 0.14,
            delay: ((slot.x * 2) % 9) * 0.25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <span className="marker-orb-core" />
          <span className="marker-orb-spec" />
        </motion.span>
      </button>
    </motion.div>
  );
};

export default StoryMarker;
