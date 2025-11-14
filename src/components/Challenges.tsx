import { motion } from 'motion/react';
import { Trophy, Zap, Target, Star, Clock, Users } from 'lucide-react';
import { useAppToast } from '../App';

const challenges = [
  {
    id: 1,
    title: 'Energy Master',
    description: 'Complete 10 daily logins in a row',
    progress: 7,
    total: 10,
    reward: '500 LYT',
    rarity: 'legendary',
    icon: Zap,
    timeLeft: '3 days',
  },
  {
    id: 2,
    title: 'Trade Specialist',
    description: 'Execute 25 successful trades',
    progress: 18,
    total: 25,
    reward: '350 LYT',
    rarity: 'epic',
    icon: Target,
    timeLeft: '5 days',
  },
  {
    id: 3,
    title: 'Community Builder',
    description: 'Invite 5 friends to join LYTHIUM',
    progress: 2,
    total: 5,
    reward: '800 LYT',
    rarity: 'legendary',
    icon: Users,
    timeLeft: 'No limit',
  },
  {
    id: 4,
    title: 'NFT Collector',
    description: 'Own 10 unique NFTs',
    progress: 6,
    total: 10,
    reward: '400 LYT',
    rarity: 'rare',
    icon: Star,
    timeLeft: '7 days',
  },
  {
    id: 5,
    title: 'Speed Trader',
    description: 'Complete 5 trades in 24 hours',
    progress: 0,
    total: 5,
    reward: '250 LYT',
    rarity: 'epic',
    icon: Clock,
    timeLeft: '1 day',
  },
  {
    id: 6,
    title: 'Rising Star',
    description: 'Reach top 1000 global ranking',
    progress: 847,
    total: 1000,
    reward: '1000 LYT',
    rarity: 'legendary',
    icon: Trophy,
    timeLeft: 'No limit',
  },
];

const getRarityColor = (rarity: string) => {
  switch (rarity) {
    case 'legendary': return { bg: '#FF00FF', text: '#FF00FF' };
    case 'epic': return { bg: '#6C63FF', text: '#6C63FF' };
    case 'rare': return { bg: '#00FFFF', text: '#00FFFF' };
    default: return { bg: '#E3E3E3', text: '#E3E3E3' };
  }
};

export default function Challenges() {
  const { toast } = useAppToast();
  
  const handleJoinChallenge = (title: string, progress: number, total: number) => {
    if (progress === total) {
      toast.success('Reward Claimed!', `Successfully claimed reward for: ${title}!`);
    } else {
      toast.success('Challenge Joined!', `You have joined: ${title}`);
    }
  };

  const handleStatClick = (label: string, value: string) => {
    toast.info(`${label}`, `Current value: ${value}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen pt-24 md:pt-32 pb-24 md:pb-12 px-4 md:px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl mb-2 text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Challenge Arena
          </h1>
          <p className="text-[#E3E3E3]/60">Connect. Earn. Evolve.</p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 gap-4 mb-8"
        >
          {[
            { label: 'Active', value: '6', color: '#00FFFF' },
            { label: 'Completed', value: '23', color: '#6C63FF' },
            { label: 'Total Earned', value: '5,420', color: '#FF00FF' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              onClick={() => handleStatClick(stat.label, stat.value)}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.98 }}
              className="relative group cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF]/20 to-[#00FFFF]/20 rounded-xl blur-lg" />
              <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4 hover:border-[#6C63FF]/50 transition-all text-center">
                <div className="text-2xl md:text-3xl mb-1 text-white" style={{ color: stat.color }}>
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm text-[#E3E3E3]/60">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Challenges Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {challenges.map((challenge, i) => (
            <ChallengeCard
              key={challenge.id}
              challenge={challenge}
              delay={i * 0.1}
              onJoin={() => handleJoinChallenge(challenge.title, challenge.progress, challenge.total)}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

interface ChallengeCardProps {
  challenge: typeof challenges[0];
  delay: number;
  onJoin: () => void;
}

function ChallengeCard({ challenge, delay, onJoin }: ChallengeCardProps) {
  const colors = getRarityColor(challenge.rarity);
  const progress = (challenge.progress / challenge.total) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      whileHover={{ scale: 1.03, rotateY: 5 }}
      className="relative group cursor-pointer"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Holographic glow */}
      <motion.div
        className="absolute inset-0 rounded-2xl blur-xl opacity-50"
        style={{ background: `linear-gradient(135deg, ${colors.bg}20, ${colors.bg}40)` }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all">
        {/* Rarity indicator */}
        <div className="absolute top-0 right-0 px-4 py-1 rounded-bl-xl text-xs uppercase backdrop-blur-xl bg-white/10 border-l border-b border-white/20" style={{ color: colors.text }}>
          {challenge.rarity}
        </div>

        <div className="p-6">
          {/* Icon with energy ring */}
          <div className="relative w-20 h-20 mb-4 mx-auto">
            {/* Energy ring */}
            <svg className="absolute inset-0 w-20 h-20 -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="35"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="4"
              />
              <motion.circle
                cx="40"
                cy="40"
                r="35"
                fill="none"
                stroke={colors.bg}
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ strokeDasharray: "220", strokeDashoffset: "220" }}
                animate={{ strokeDashoffset: 220 - (220 * progress) / 100 }}
                transition={{ duration: 1, delay: delay + 0.3 }}
              />
            </svg>
            
            {/* Icon */}
            <div className="absolute inset-2 rounded-full bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center backdrop-blur-sm">
              <challenge.icon className="w-8 h-8" style={{ color: colors.bg }} />
            </div>
          </div>

          {/* Content */}
          <h3 className="text-xl mb-2 text-white text-center">{challenge.title}</h3>
          <p className="text-sm text-[#E3E3E3]/60 text-center mb-4 line-clamp-2">
            {challenge.description}
          </p>

          {/* Progress */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-[#E3E3E3]/60">Progress</span>
              <span className="text-sm text-white">
                {challenge.progress}/{challenge.total}
              </span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, delay: delay + 0.2 }}
                className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${colors.bg}80, ${colors.bg})` }}
              />
            </div>
          </div>

          {/* Reward & Time */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#00FFFF]" />
              <span className="text-[#00FFFF]">{challenge.reward}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-[#E3E3E3]/60">
              <Clock className="w-4 h-4" />
              {challenge.timeLeft}
            </div>
          </div>

          {/* Action Button */}
          <motion.button
            onClick={onJoin}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full py-3 rounded-xl relative overflow-hidden group/btn"
          >
            <div className="absolute inset-0 bg-gradient-to-r opacity-100 group-hover/btn:opacity-90 transition-opacity"
              style={{ background: `linear-gradient(90deg, ${colors.bg}80, ${colors.bg})` }}
            />
            <span className="relative z-10 text-white">
              {progress === 100 ? 'Claim Reward' : 'Join Challenge'}
            </span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
