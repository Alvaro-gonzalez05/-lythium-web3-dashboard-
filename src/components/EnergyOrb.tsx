import { motion } from 'motion/react';

export default function EnergyOrb() {
  return (
    <div className="relative w-48 h-48 md:w-64 md:h-64">
      {/* Outer glow rings optimizados - reducidos de 3 a 2 */}
      {[0, 1].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-0 rounded-full border-2 border-[#6C63FF]/30"
          style={{ willChange: 'transform, opacity' }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0, 0.4],
            rotate: [0, 120, 360],
          }}
          transition={{
            duration: 5,
            delay: i * 0.6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Main orb optimizado */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ willChange: 'transform' }}
        animate={{
          scale: [1, 1.08, 1],
          rotate: [0, 360],
        }}
        transition={{
          scale: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          },
          rotate: {
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }
        }}
      >
        {/* Inner gradient layers simplificadas */}
        <div className="absolute inset-6 rounded-full bg-gradient-to-br from-[#6C63FF] via-[#00FFFF] to-[#FF00FF] blur-xl opacity-50" />
        <div className="absolute inset-12 rounded-full bg-gradient-to-tl from-[#FF00FF] via-[#6C63FF] to-[#00FFFF] blur-lg opacity-70" />
        
        {/* Core simplificado */}
        <div className="absolute inset-16 rounded-full bg-white/85 shadow-[0_0_40px_15px_rgba(108,99,255,0.6)]" />
      </motion.div>

      {/* Partículas orbitales reducidas de 8 a 4 */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-[#00FFFF] rounded-full shadow-[0_0_8px_2px_rgba(0,255,255,0.6)]"
          style={{
            top: '50%',
            left: '50%',
            willChange: 'transform, opacity',
          }}
          animate={{
            x: [0, Math.cos((i / 4) * Math.PI * 2) * 100, 0],
            y: [0, Math.sin((i / 4) * Math.PI * 2) * 100, 0],
            scale: [1, 1.3, 1],
            opacity: [0.4, 1, 0.4],
          }}
          transition={{
            duration: 8,
            delay: i * 0.4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
