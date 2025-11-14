import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Zap, Globe, Shield, ChevronRight, Sparkles, Cpu, Database } from 'lucide-react';
import FloatingParticles from './FloatingParticles';
import DigitalGrid from './DigitalGrid';
import ScanLines from './ScanLines';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface OnboardingScreenProps {
  onConnect: () => void;
}

export default function OnboardingScreen({ onConnect }: OnboardingScreenProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoverFeature, setHoverFeature] = useState<number | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const features = [
    { 
      icon: Globe, 
      title: 'CONNECT', 
      desc: 'Link your wallet to the metaverse',
      color: '#00FFFF',
      gradient: 'from-[#00FFFF]/20 to-[#0088FF]/20',
      image: 'https://i.pinimg.com/736x/dc/2d/ba/dc2dbac11412a84fb81d7b3b33ccf43b.jpg'
    },
    { 
      icon: Zap, 
      title: 'EVOLVE', 
      desc: 'Complete missions, earn rewards',
      color: '#6C63FF',
      gradient: 'from-[#6C63FF]/20 to-[#FF00FF]/20',
      image: 'https://i.pinimg.com/736x/42/80/21/428021e123b5f7ea7132076b8cf80a1c.jpg'
    },
    { 
      icon: Shield, 
      title: 'DOMINATE', 
      desc: 'Rise through the global ranks',
      color: '#FF00FF',
      gradient: 'from-[#FF00FF]/20 to-[#FF0080]/20',
      image: 'https://i.pinimg.com/736x/b3/33/89/b33389a5b23c78190c76279f6450e6a0.jpg'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden"
    >
      {/* Digital Grid Background */}
      <DigitalGrid />
      
      {/* Scan Lines Effect */}
      <ScanLines />
      
      {/* Advanced Particles */}
      <FloatingParticles />

      {/* Corner Decorations */}
      <div className="fixed top-0 left-0 w-64 h-64 pointer-events-none">
        <motion.div
          className="absolute top-0 left-0 w-1 h-32 bg-gradient-to-b from-[#00FFFF] to-transparent"
          animate={{ scaleY: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-0 left-0 w-32 h-1 bg-gradient-to-r from-[#00FFFF] to-transparent"
          animate={{ scaleX: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        />
      </div>
      <div className="fixed bottom-0 right-0 w-64 h-64 pointer-events-none">
        <motion.div
          className="absolute bottom-0 right-0 w-1 h-32 bg-gradient-to-t from-[#FF00FF] to-transparent"
          animate={{ scaleY: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-32 h-1 bg-gradient-to-l from-[#FF00FF] to-transparent"
          animate={{ scaleX: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl w-full">
        {/* Animated Title with Cyberpunk Effect */}
        <motion.div className="text-center mb-12 relative">
          {/* Background glow effect only */}
          <motion.div
            className="absolute inset-0 blur-3xl opacity-20"
            animate={{
              background: [
                'radial-gradient(circle, #00FFFF 0%, transparent 70%)',
                'radial-gradient(circle, #FF00FF 0%, transparent 70%)',
                'radial-gradient(circle, #6C63FF 0%, transparent 70%)',
                'radial-gradient(circle, #00FFFF 0%, transparent 70%)',
              ]
            }}
            transition={{ duration: 5, repeat: Infinity }}
          />
          
          <motion.h1 
            className="text-4xl md:text-7xl mb-6 relative z-10"
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            {'LYTHIUM'.split('').map((char, i) => (
              <motion.span
                key={i}
                className="inline-block bg-gradient-to-r from-[#00FFFF] via-[#6C63FF] to-[#FF00FF] bg-clip-text text-transparent"
                initial={{ opacity: 0, y: 50, rotateX: 90 }}
                animate={{ 
                  opacity: 1, 
                  y: 0, 
                  rotateX: 0,
                }}
                transition={{ 
                  delay: i * 0.05,
                  duration: 0.4,
                  type: "spring",
                  stiffness: 150
                }}
                whileHover={{ 
                  scale: 1.2, 
                  color: '#00FFFF',
                  textShadow: '0 0 20px #00FFFF'
                }}
                style={{ 
                  display: 'inline-block',
                  cursor: 'pointer',
                  textShadow: '0 0 40px rgba(0, 255, 255, 1), 0 0 80px rgba(108, 99, 255, 0.8), 0 0 120px rgba(255, 0, 255, 0.6), 0 6px 12px rgba(0, 0, 0, 1)'
                }}
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>

          {/* Subtitle with typing effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="relative z-10"
          >
            <motion.p
              className="text-lg md:text-2xl text-[#00FFFF] mb-2"
              animate={{
                textShadow: [
                  '0 0 15px rgba(0, 255, 255, 0.7)',
                  '0 0 25px rgba(0, 255, 255, 0.9)',
                  '0 0 15px rgba(0, 255, 255, 0.7)',
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                textShadow: '0 0 25px rgba(0, 255, 255, 1), 0 6px 12px rgba(0, 0, 0, 1)'
              }}
            >
              THE FUTURE IS NOW
            </motion.p>
            <p 
              className="text-base md:text-lg text-white" 
              style={{
                textShadow: '0 0 20px rgba(255, 255, 255, 0.8), 0 6px 12px rgba(0, 0, 0, 1)'
              }}
            >
              Connect. Evolve. Dominate.
            </p>
          </motion.div>

          {/* Decorative lines */}
          <div className="flex items-center justify-center gap-4 mt-6 relative z-10">
            <motion.div 
              className="h-px w-24 bg-gradient-to-r from-transparent to-[#00FFFF]"
              animate={{ scaleX: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <Sparkles className="w-6 h-6 text-[#00FFFF]" style={{
              filter: 'drop-shadow(0 0 10px rgba(0, 255, 255, 0.7))'
            }} />
            <motion.div 
              className="h-px w-24 bg-gradient-to-l from-transparent to-[#00FFFF]"
              animate={{ scaleX: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            />
          </div>
        </motion.div>

        {/* Feature Cards - Holographic Style */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ delay: 0.6 + i * 0.1, type: "spring", stiffness: 150 }}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              onHoverStart={() => setHoverFeature(i)}
              onHoverEnd={() => setHoverFeature(null)}
              className="relative group cursor-pointer"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Animated border */}
              <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                  background: `linear-gradient(45deg, ${feature.color}, transparent, ${feature.color})`,
                  backgroundSize: '200% 200%',
                }}
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-2xl blur-xl group-hover:blur-2xl transition-all`} />
              
              <div className="relative bg-transparent border border-white/20 rounded-2xl p-8 hover:border-white/60 transition-all h-full overflow-hidden group-hover:bg-transparent">
                {/* HD Fantasy image background on hover - MAXIMUM VISIBILITY */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-95 transition-all duration-300"
                  initial={{ scale: 1.02 }}
                  whileHover={{ scale: 1, opacity: 0.95 }}
                >
                  <ImageWithFallback
                    src={feature.image}
                    alt={`${feature.title} fantasy HD`}
                    className="w-full h-full object-cover rounded-2xl brightness-110 contrast-110 saturate-110"
                  />
                  {/* Ultra minimal overlay for text only */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent rounded-2xl" />
                </motion.div>

                {/* Icon with maximum visibility over HD image */}
                <div className="relative mb-6 z-20">
                  {/* Ultra strong glow effect */}
                  <motion.div
                    className="absolute inset-0 rounded-full blur-2xl opacity-90"
                    style={{ backgroundColor: feature.color }}
                    animate={hoverFeature === i ? {
                      scale: [1, 1.4, 1],
                      opacity: [0.9, 1, 0.9]
                    } : {}}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  
                  {/* Strong dark background for icon */}
                  <div className="absolute inset-0 w-16 h-16 rounded-full bg-black/80 backdrop-blur-lg border-2 border-white/30" />
                  
                  <feature.icon 
                    className="w-16 h-16 relative z-10" 
                    style={{ 
                      color: feature.color,
                      filter: `drop-shadow(0 0 16px ${feature.color}) drop-shadow(0 0 8px rgba(255,255,255,0.5))`,
                    }}
                    strokeWidth={2} 
                  />
                </div>

                <h3 className="text-2xl mb-3 text-white relative z-20 font-bold" style={{ 
                  fontFamily: 'Orbitron, sans-serif', 
                  textShadow: '3px 3px 0px rgba(0,0,0,1), 0 0 20px rgba(0,0,0,0.9)' 
                }}>
                  {feature.title}
                </h3>
                <p className="text-white relative z-20 font-semibold leading-relaxed" style={{ 
                  textShadow: '2px 2px 0px rgba(0,0,0,1), 0 0 10px rgba(0,0,0,0.9)' 
                }}>
                  {feature.desc}
                </p>

                {/* Hexagon decoration */}
                <div className="absolute bottom-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity z-10">
                  <svg width="40" height="40" viewBox="0 0 40 40">
                    <polygon 
                      points="20,2 35,11 35,29 20,38 5,29 5,11" 
                      fill="none" 
                      stroke={feature.color}
                      strokeWidth="1"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          {/* Primary CTA */}
          <motion.button
            onClick={onConnect}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-10 py-5 rounded-xl overflow-hidden"
          >
            {/* Animated background layers */}
            <motion.div
              className="absolute inset-0"
              animate={{
                background: [
                  'linear-gradient(90deg, #00FFFF 0%, #6C63FF 50%, #FF00FF 100%)',
                  'linear-gradient(90deg, #FF00FF 0%, #00FFFF 50%, #6C63FF 100%)',
                  'linear-gradient(90deg, #6C63FF 0%, #FF00FF 50%, #00FFFF 100%)',
                  'linear-gradient(90deg, #00FFFF 0%, #6C63FF 50%, #FF00FF 100%)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            
            {/* Glow effect */}
            <motion.div
              className="absolute inset-0 blur-xl opacity-50"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                background: 'radial-gradient(circle, #00FFFF 0%, transparent 70%)'
              }}
            />

            <span className="relative z-10 flex items-center gap-3 text-white text-lg" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <Zap className="w-6 h-6" />
              CONNECT WALLET
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ChevronRight className="w-5 h-5" />
              </motion.div>
            </span>

            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/50 group-hover:border-white transition-colors" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white/50 group-hover:border-white transition-colors" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white/50 group-hover:border-white transition-colors" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/50 group-hover:border-white transition-colors" />
          </motion.button>

          {/* Secondary CTA */}
          <motion.button
            onClick={onConnect}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-10 py-5 rounded-xl backdrop-blur-xl bg-white/5 border-2 border-[#00FFFF]/50 text-white hover:border-[#00FFFF] transition-all overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#00FFFF]/0 via-[#00FFFF]/20 to-[#00FFFF]/0"
              animate={{
                x: ['-100%', '100%']
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="relative z-10 flex items-center gap-3 text-lg" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <Database className="w-6 h-6" />
              EXPLORE DEMO
            </span>
          </motion.button>
        </motion.div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 grid grid-cols-3 gap-6"
        >
          {[
            { value: '10K+', label: 'Active Users' },
            { value: '50M+', label: 'LYT Traded' },
            { value: '100K+', label: 'NFTs Minted' }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 + i * 0.05 }}
              className="text-center"
            >
              <div className="text-2xl md:text-4xl mb-2 bg-gradient-to-r from-[#00FFFF] to-[#FF00FF] bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-[#E3E3E3]/60">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Floating Tech Elements */}
        <motion.div
          className="absolute top-1/4 left-10 hidden lg:block"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        >
          <Cpu className="w-12 h-12 text-[#00FFFF]/30" />
        </motion.div>
        <motion.div
          className="absolute bottom-1/4 right-10 hidden lg:block"
          animate={{
            y: [0, 20, 0],
            rotate: [0, -180, -360]
          }}
          transition={{ duration: 10, repeat: Infinity }}
        >
          <Database className="w-12 h-12 text-[#FF00FF]/30" />
        </motion.div>
      </div>
    </motion.div>
  );
}
