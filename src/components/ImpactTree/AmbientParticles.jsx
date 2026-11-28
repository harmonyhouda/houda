import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const PARTICLES = [
  { id: 1, left: '22%', top: '30%', size: 4, duration: 7, delay: 0 },
  { id: 2, left: '74%', top: '26%', size: 3, duration: 8.5, delay: 1.2 },
  { id: 3, left: '38%', top: '18%', size: 5, duration: 9, delay: 0.6 },
  { id: 4, left: '62%', top: '42%', size: 3, duration: 7.5, delay: 2.1 },
  { id: 5, left: '18%', top: '52%', size: 4, duration: 8, delay: 1.7 },
  { id: 6, left: '80%', top: '48%', size: 4, duration: 9.5, delay: 0.9 },
  { id: 7, left: '49%', top: '65%', size: 3, duration: 6.8, delay: 2.5 },
  { id: 8, left: '53%', top: '22%', size: 4, duration: 8.2, delay: 1.4 },
];

const AmbientParticles = ({ isActive = true }) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion || !isActive) {
    return null;
  }

  return (
    <div className="impact-ambient-particles" aria-hidden="true">
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="impact-particle"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
          }}
          initial={{ opacity: 0, y: 0 }}
          animate={{
            opacity: [0.15, 0.7, 0.15],
            y: [-6, -18, -6],
            scale: [0.9, 1.15, 0.9],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

export default AmbientParticles;
