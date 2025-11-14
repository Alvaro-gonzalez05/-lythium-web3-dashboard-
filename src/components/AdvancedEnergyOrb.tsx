import { motion } from 'motion/react';

export default function AdvancedEnergyOrb() {
  return (
    <div className="relative w-64 h-64 md:w-96 md:h-96">
      {/* Outer rotating hexagon */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <svg className="w-full h-full" viewBox="0 0 200 200">
          <defs>
            <linearGradient id="hexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00FFFF" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#6C63FF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FF00FF" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <polygon 
            points="100,10 170,50 170,150 100,190 30,150 30,50" 
            fill="none" 
            stroke="url(#hexGrad)"
            strokeWidth="2"
          />
        </svg>
      </motion.div>

      {/* Multiple rotating rings */}
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 5 - i * 0.5,
            delay: i * 0.3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div 
            className="w-full h-full rounded-full border-2"
            style={{
              borderColor: i % 2 === 0 ? '#00FFFF' : '#FF00FF',
              borderStyle: 'dashed',
              opacity: 0.3
            }}
          />
        </motion.div>
      ))}

      {/* Center orb with layers */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* Outer glow */}
        <motion.div
          className="absolute inset-8 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0,255,255,0.4) 0%, rgba(108,99,255,0.3) 50%, rgba(255,0,255,0.2) 100%)',
            filter: 'blur(30px)'
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.6, 0.9, 0.6]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* Middle layer */}
        <motion.div
          className="absolute inset-16 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,0,255,0.6) 0%, rgba(0,255,255,0.4) 100%)',
            filter: 'blur(20px)'
          }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        {/* Core sphere */}
        <motion.div
          className="absolute inset-20 md:inset-24 rounded-full"
          style={{
            background: 'radial-gradient(circle at 30% 30%, #ffffff 0%, #00FFFF 30%, #6C63FF 60%, #FF00FF 100%)',
            boxShadow: '0 0 60px rgba(0,255,255,0.8), inset 0 0 30px rgba(255,255,255,0.5)'
          }}
          animate={{
            boxShadow: [
              '0 0 60px rgba(0,255,255,0.8), inset 0 0 30px rgba(255,255,255,0.5)',
              '0 0 80px rgba(255,0,255,0.9), inset 0 0 40px rgba(255,255,255,0.7)',
              '0 0 60px rgba(0,255,255,0.8), inset 0 0 30px rgba(255,255,255,0.5)',
            ]
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Inner highlight */}
        <motion.div
          className="absolute top-1/3 left-1/3 w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/80 blur-md"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.6, 0.9, 0.6]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      {/* Orbiting particles */}
      {[...Array(12)].map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const radius = 140;
        return (
          <motion.div
            key={i}
            className="absolute w-3 h-3 rounded-full"
            style={{
              background: i % 3 === 0 ? '#00FFFF' : i % 3 === 1 ? '#6C63FF' : '#FF00FF',
              boxShadow: `0 0 10px ${i % 3 === 0 ? '#00FFFF' : i % 3 === 1 ? '#6C63FF' : '#FF00FF'}`,
              top: '50%',
              left: '50%',
            }}
            animate={{
              x: [
                Math.cos(angle) * radius,
                Math.cos(angle + Math.PI) * radius,
                Math.cos(angle) * radius
              ],
              y: [
                Math.sin(angle) * radius,
                Math.sin(angle + Math.PI) * radius,
                Math.sin(angle) * radius
              ],
              scale: [1, 1.5, 1],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{
              duration: 8,
              delay: i * 0.2,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        );
      })}

      {/* Electric arcs */}
      <motion.div
        className="absolute inset-12"
        animate={{ rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      >
        <svg className="w-full h-full" viewBox="0 0 200 200">
          <defs>
            <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00FFFF" stopOpacity="0" />
              <stop offset="50%" stopColor="#00FFFF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00FFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 100,20 Q 150,100 100,180"
            fill="none"
            stroke="url(#arcGrad)"
            strokeWidth="2"
            animate={{
              opacity: [0, 1, 0],
              strokeDashoffset: [0, 200]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            strokeDasharray="10 5"
          />
        </svg>
      </motion.div>
    </div>
  );
}
