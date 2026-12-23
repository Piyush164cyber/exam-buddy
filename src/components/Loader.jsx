import React from 'react';
import { motion } from 'framer-motion';
import Logo from './Logo';

export default function Loader() {
  return (
    <motion.div
      className="loader-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
      aria-label="Loading Exam Buddy"
    >
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <Logo />
      </motion.div>

      <div className="loader-track">
        <motion.div
          className="loader-fill"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <motion.p
        className="loader-caption"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.5 }}
      >
        Preparing your academic workspace
      </motion.p>
    </motion.div>
  );
}
