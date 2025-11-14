import { motion } from 'motion/react';

export default function ScanLines() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Horizontal scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00FFFF] to-transparent shadow-[0_0_10px_#00FFFF]"
        animate={{
          top: ['0%', '100%']
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Vertical scan line */}
      <motion.div
        className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#FF00FF] to-transparent shadow-[0_0_10px_#FF00FF]"
        animate={{
          left: ['0%', '100%']
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Scan effect overlay */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.1) 0px, transparent 2px, transparent 4px)',
        }}
        animate={{
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{
          duration: 3,
          repeat: Infinity
        }}
      />

      {/* Glitch bars */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute left-0 right-0 bg-[#00FFFF]/10"
          style={{
            height: Math.random() * 100 + 50,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0, 0.3, 0],
            scaleY: [1, 1.2, 1]
          }}
          transition={{
            duration: 0.2,
            delay: i * 3 + Math.random() * 2,
            repeat: Infinity,
            repeatDelay: 5
          }}
        />
      ))}
    </div>
  );
}
