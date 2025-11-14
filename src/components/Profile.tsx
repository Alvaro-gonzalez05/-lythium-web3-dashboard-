import { motion } from 'motion/react';
import { useState } from 'react';
import { User, Settings, Award, Activity, Zap, Trophy, Target, Star, Globe, Shield, Bell, Palette } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useAppToast } from '../App';

const achievements = [
  { id: 1, icon: Trophy, title: 'First Trade', date: 'Jan 15, 2025', color: '#FFD700' },
  { id: 2, icon: Zap, title: 'Energy Master', date: 'Jan 20, 2025', color: '#00FFFF' },
  { id: 3, icon: Target, title: '10 Challenges', date: 'Feb 5, 2025', color: '#6C63FF' },
  { id: 4, icon: Star, title: 'NFT Collector', date: 'Feb 12, 2025', color: '#FF00FF' },
  { id: 5, icon: Globe, title: 'Global Trader', date: 'Feb 20, 2025', color: '#00FFFF' },
  { id: 6, icon: Shield, title: 'Security Pro', date: 'Mar 1, 2025', color: '#6C63FF' },
];

const stats = [
  { label: 'Total Trades', value: '156', icon: Activity },
  { label: 'Challenges Won', value: '23', icon: Trophy },
  { label: 'NFTs Owned', value: '12', icon: Star },
  { label: 'Global Rank', value: '#847', icon: Award },
];

export default function Profile() {
  const [activeTab, setActiveTab] = useState<'stats' | 'achievements' | 'settings'>('stats');
  const { toast } = useAppToast();

  const handleStatClick = (label: string, value: string) => {
    toast.info(`${label}`, `Current value: ${value}`);
  };

  const handleAchievementClick = (title: string) => {
    toast.success('Achievement Unlocked!', `${title} - Well done!`);
  };

  const handleSettingClick = (title: string) => {
    toast.info('Settings', `Opening ${title} configuration...`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen pt-24 md:pt-32 pb-24 md:pb-12 px-4 md:px-6"
    >
      <div className="max-w-5xl mx-auto">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative mb-8"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF]/30 to-[#00FFFF]/30 rounded-3xl blur-2xl" />
          <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-[#6C63FF]/50 transition-all">
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* 3D Avatar */}
              <motion.div
                whileHover={{ rotateY: 15, scale: 1.05 }}
                className="relative w-40 h-40"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Rotating rings */}
                {[...Array(2)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0 rounded-full border-2 border-[#6C63FF]/30"
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      rotate: { duration: 10 + i * 5, repeat: Infinity, ease: "linear" },
                      scale: { duration: 3, delay: i * 0.5, repeat: Infinity, ease: "easeInOut" }
                    }}
                  />
                ))}
                
                {/* Avatar image */}
                <div className="absolute inset-4 rounded-full overflow-hidden border-4 border-[#00FFFF]/50">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1633957897986-70e83293f3ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwYXZhdGFyfGVufDF8fHx8MTc2Mjk1OTI4Mnww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Level badge */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1 backdrop-blur-xl bg-gradient-to-r from-[#6C63FF] to-[#00FFFF] rounded-full border border-white/20">
                  <span className="text-white">LVL 42</span>
                </div>
              </motion.div>

              {/* Profile Info */}
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl md:text-4xl mb-2 text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  CyberWarrior_847
                </h1>
                <p className="text-[#00FFFF] mb-4">0x7a3d...9c2f</p>
                <p className="text-[#E3E3E3]/60 mb-6">
                  Digital nomad exploring the metaverse. Collector of rare NFTs and challenge conqueror.
                </p>
                
                {/* Quick Stats */}
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  <div className="px-4 py-2 backdrop-blur-xl bg-white/10 border border-white/20 rounded-lg">
                    <span className="text-[#E3E3E3]/60">Member since </span>
                    <span className="text-white">Jan 2025</span>
                  </div>
                  <div className="px-4 py-2 backdrop-blur-xl bg-white/10 border border-white/20 rounded-lg">
                    <span className="text-[#E3E3E3]/60">Energy </span>
                    <span className="text-[#00FFFF]">89%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 mb-8 overflow-x-auto pb-2"
        >
          {[
            { id: 'stats' as const, label: 'Statistics', icon: Activity },
            { id: 'achievements' as const, label: 'Achievements', icon: Trophy },
            { id: 'settings' as const, label: 'Settings', icon: Settings },
          ].map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative px-6 py-3 rounded-xl whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'text-white'
                  : 'text-[#E3E3E3]/60 hover:text-white'
              }`}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="profileTab"
                  className="absolute inset-0 bg-gradient-to-r from-[#6C63FF]/30 to-[#00FFFF]/30 rounded-xl border border-[#6C63FF]/50"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Tab Content */}
        {activeTab === 'stats' && (
          <motion.div
            key="stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="grid sm:grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleStatClick(stat.label, stat.value)}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative group cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF]/20 to-[#00FFFF]/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                  <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#6C63FF]/50 transition-all">
                    <stat.icon className="w-10 h-10 mb-4 text-[#00FFFF]" strokeWidth={1.5} />
                    <div className="text-3xl mb-2 text-white">{stat.value}</div>
                    <div className="text-[#E3E3E3]/60">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'achievements' && (
          <motion.div
            key="achievements"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {achievements.map((achievement, i) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleAchievementClick(achievement.title)}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative group cursor-pointer"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="absolute inset-0 rounded-2xl blur-xl opacity-50 group-hover:blur-2xl transition-all"
                    style={{ background: `linear-gradient(135deg, ${achievement.color}40, ${achievement.color}20)` }}
                  />
                  <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/30 transition-all text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center backdrop-blur-sm">
                      <achievement.icon className="w-8 h-8" style={{ color: achievement.color }} />
                    </div>
                    <h3 className="text-lg mb-2 text-white">{achievement.title}</h3>
                    <p className="text-sm text-[#E3E3E3]/60">{achievement.date}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'settings' && (
          <motion.div
            key="settings"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {[
              { icon: User, title: 'Account Settings', desc: 'Manage your profile and preferences' },
              { icon: Bell, title: 'Notifications', desc: 'Configure notification preferences' },
              { icon: Shield, title: 'Security', desc: 'Two-factor auth and security settings' },
              { icon: Palette, title: 'Appearance', desc: 'Customize your interface' },
              { icon: Globe, title: 'Language', desc: 'English (US)' },
            ].map((setting, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => handleSettingClick(setting.title)}
                whileHover={{ x: 5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative group cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF]/20 to-[#00FFFF]/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-all" />
                <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-6 hover:border-[#6C63FF]/50 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6C63FF]/20 to-[#00FFFF]/20 flex items-center justify-center">
                      <setting.icon className="w-6 h-6 text-[#00FFFF]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg mb-1 text-white">{setting.title}</h3>
                      <p className="text-sm text-[#E3E3E3]/60">{setting.desc}</p>
                    </div>
                    <div className="text-[#E3E3E3]/40">›</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
