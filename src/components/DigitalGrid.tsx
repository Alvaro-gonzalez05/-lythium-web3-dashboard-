import { motion } from 'motion/react';

export default function DigitalGrid() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
      {/* Perspective grid */}
      <div className="absolute inset-0" style={{ perspective: '1000px' }}>
        <motion.div
          className="absolute inset-0"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'rotateX(60deg) translateZ(-200px)',
          }}
          animate={{
            transform: [
              'rotateX(60deg) translateZ(-200px) translateY(0px)',
              'rotateX(60deg) translateZ(-200px) translateY(100px)',
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        >
          {/* Horizontal lines */}
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={`h-${i}`}
              className="absolute w-full h-px bg-gradient-to-r from-transparent via-[#00FFFF] to-transparent"
              style={{
                top: `${i * 100}px`,
                opacity: 0.3 - (i * 0.01)
              }}
              animate={{
                opacity: [0.3 - (i * 0.01), 0.5 - (i * 0.01), 0.3 - (i * 0.01)]
              }}
              transition={{ duration: 3, delay: i * 0.1, repeat: Infinity }}
            />
          ))}
          
          {/* Vertical lines */}
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={`v-${i}`}
              className="absolute h-full w-px bg-gradient-to-b from-transparent via-[#00FFFF] to-transparent"
              style={{
                left: `${i * 100}px`,
                opacity: 0.2
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* Moving grid points */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={`point-${i}`}
          className="absolute w-1 h-1 rounded-full bg-[#00FFFF] shadow-[0_0_10px_#00FFFF]"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -500, 0],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0]
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            delay: i * 0.3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
