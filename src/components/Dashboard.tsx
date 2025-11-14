import { motion } from 'motion/react';
import { TrendingUp, Trophy, Zap, DollarSign, ArrowUpRight, Award } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useAppToast } from '../App';

const portfolioData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 5200 },
  { name: 'Mar', value: 4800 },
  { name: 'Apr', value: 6400 },
  { name: 'May', value: 7200 },
  { name: 'Jun', value: 8900 },
];

const missions = [
  { id: 1, title: 'Daily Login Streak', progress: 7, total: 10, reward: '50 LYT' },
  { id: 2, title: 'Trade 5 NFTs', progress: 3, total: 5, reward: '100 LYT' },
  { id: 3, title: 'Invite 3 Friends', progress: 1, total: 3, reward: '200 LYT' },
];

const nfts = [
  { 
    id: 1, 
    name: 'Cyber Punk #2847', 
    rarity: 'Legendary', 
    image: 'https://i.pinimg.com/736x/45/f3/fd/45f3fd9250918084d15a1d6190fe7c5a.jpg',
    description: 'A mystical warrior with divine energy'
  },
  { 
    id: 2, 
    name: 'Digital Warrior #891', 
    rarity: 'Epic', 
    image: 'https://i.pinimg.com/736x/01/53/0d/01530d611a17da65959fcdbff1579be1.jpg',
    description: 'Celestial guardian with stellar powers'
  },
  { 
    id: 3, 
    name: 'Neon Spirit #3421', 
    rarity: 'Rare', 
    image: 'https://i.pinimg.com/736x/a8/b9/4c/a8b94c7d44e18bfc53495cf18e7ae806.jpg',
    description: 'Rainbow spirit with cosmic energy'
  },
];

export default function Dashboard() {
  const { toast } = useAppToast();

  const handleMissionClick = (title: string) => {
    toast.success('Mission Activated!', `"${title}" has been started successfully`);
  };

  const handleNFTClick = (name: string) => {
    toast.info('NFT Details', `Viewing detailed information for ${name}`);
  };

  const handleStatClick = (label: string) => {
    toast.info('Statistics', `Detailed ${label.toLowerCase()} analytics coming soon`);
  };

  const handleViewAll = (section: string) => {
    toast.info('View All', `Opening ${section} section...`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen p-4 relative"
    >
      {/* Enhanced Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#6C63FF]/20 rounded-full blur-[100px]"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-[#00FFFF]/20 rounded-full blur-[100px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Enhanced Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <motion.h1 
            className="text-5xl md:text-6xl font-bold mb-4"
            style={{
              background: 'linear-gradient(135deg, #00FFFF 0%, #6C63FF 50%, #FF00FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 0 30px rgba(0, 255, 255, 0.5)',
              filter: 'drop-shadow(0 0 20px rgba(108, 99, 255, 0.4))'
            }}
          >
            Dashboard
          </motion.h1>
          <motion.p 
            className="text-xl text-[#00FFFF]/90"
            style={{
              textShadow: '0 0 15px rgba(0, 255, 255, 0.6)'
            }}
          >
            Welcome back, Digital Pioneer
          </motion.p>
        </motion.div>

        {/* Stats Grid with Enhanced Effects */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {[
            { title: 'Total Value', value: '$12,847', icon: DollarSign, color: '#00FFFF' },
            { title: 'Active Missions', value: '2,456', icon: Zap, color: '#6C63FF' },
            { title: 'NFTs Owned', value: '23', icon: Trophy, color: '#FF00FF' },
            { title: 'Daily Earnings', value: '$234', icon: TrendingUp, color: '#FFD700' },
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative group cursor-pointer"
            >
              {/* Enhanced Card Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 to-gray-800/60 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl" />
              
              {/* Animated Border */}
              <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(135deg, ${stat.color}40, transparent, ${stat.color}40)`,
                  border: `2px solid ${stat.color}60`,
                }}
                animate={{
                  boxShadow: [
                    `0 0 20px ${stat.color}30`,
                    `0 0 40px ${stat.color}60`,
                    `0 0 20px ${stat.color}30`,
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              
              {/* Card Content */}
              <div className="relative z-10 p-8">
                <div className="flex items-center justify-between mb-4">
                  <stat.icon 
                    className="w-10 h-10" 
                    style={{ 
                      color: stat.color,
                      filter: `drop-shadow(0 0 15px ${stat.color}60)` 
                    }} 
                  />
                  <ArrowUpRight 
                    className="w-6 h-6 text-white/60 group-hover:text-white/90 transition-colors" 
                  />
                </div>
                <motion.h3 
                  className="text-3xl md:text-4xl font-bold mb-2"
                  style={{ 
                    color: stat.color,
                    textShadow: `0 0 20px ${stat.color}60`
                  }}
                >
                  {stat.value}
                </motion.h3>
                <p className="text-white/80 text-lg font-medium">{stat.title}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Portfolio Chart & Quick Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Portfolio Chart */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="lg:col-span-2 relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 to-gray-800/70 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl" />
            <motion.div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              animate={{
                boxShadow: [
                  '0 0 30px rgba(0, 255, 255, 0.1)',
                  '0 0 60px rgba(108, 99, 255, 0.2)',
                  '0 0 30px rgba(0, 255, 255, 0.1)',
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            
            <div className="relative z-10 p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Portfolio Performance</h3>
                  <p className="text-[#00FFFF]/80">Last 6 months growth</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-[#00FF88]">+24.7%</p>
                  <p className="text-sm text-white/60">This month</p>
                </div>
              </div>
              
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={portfolioData}>
                    <defs>
                      <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00FFFF" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#6C63FF" stopOpacity={0.2}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis 
                      dataKey="name" 
                      stroke="rgba(255,255,255,0.6)"
                      fontSize={12}
                    />
                    <YAxis 
                      stroke="rgba(255,255,255,0.6)"
                      fontSize={12}
                    />
                    <Tooltip 
                      contentStyle={{
                        background: 'rgba(0,0,0,0.8)',
                        border: '1px solid rgba(0,255,255,0.3)',
                        borderRadius: '12px',
                        color: '#fff'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#00FFFF" 
                      strokeWidth={3}
                      fill="url(#colorGradient)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 to-gray-800/70 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl" />
            <div className="relative z-10 p-8">
              <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
              <div className="space-y-4">
                {[
                  { name: 'Trade NFTs', icon: '🎨', color: '#FF00FF' },
                  { name: 'Stake Tokens', icon: '⚡', color: '#6C63FF' },
                  { name: 'View Analytics', icon: '📊', color: '#00FFFF' },
                  { name: 'Join Mission', icon: '🚀', color: '#FFD700' }
                ].map((action, index) => (
                  <motion.button
                    key={action.name}
                    whileHover={{ scale: 1.05, x: 10 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/30 transition-all duration-300 text-left group"
                    onClick={() => toast.info('Action', `${action.name} feature coming soon!`)}
                  >
                    <div className="flex items-center space-x-4">
                      <span className="text-2xl">{action.icon}</span>
                      <span className="text-white font-medium">{action.name}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Active Missions */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="mb-12 relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 to-gray-800/70 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl" />
          <div className="relative z-10 p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-white">Active Missions</h3>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-[#6C63FF] to-[#FF00FF] text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                View All
              </motion.button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {missions.map((mission, index) => (
                <motion.div
                  key={mission.id}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 1.1 + index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="relative group cursor-pointer"
                  onClick={() => handleMissionClick(mission.title)}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-xl border border-white/20 shadow-lg" />
                  <motion.div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                    animate={{
                      boxShadow: [
                        '0 0 20px rgba(108, 99, 255, 0.2)',
                        '0 0 40px rgba(108, 99, 255, 0.4)',
                        '0 0 20px rgba(108, 99, 255, 0.2)',
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  
                  <div className="relative z-10 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Award className="w-8 h-8 text-[#FFD700]" />
                      <span className="px-3 py-1 bg-[#6C63FF]/20 text-[#6C63FF] rounded-full text-sm font-medium">
                        {mission.reward}
                      </span>
                    </div>
                    
                    <h4 className="text-lg font-semibold text-white mb-3">{mission.title}</h4>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-white/80">Progress</span>
                        <span className="text-[#00FFFF]">{mission.progress}/{mission.total}</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <motion.div
                          className="h-2 bg-gradient-to-r from-[#00FFFF] to-[#6C63FF] rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${(mission.progress / mission.total) * 100}%` }}
                          transition={{ delay: 1.2 + index * 0.1, duration: 0.8 }}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Featured NFTs */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 to-gray-800/70 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl" />
          <div className="relative z-10 p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-white">Featured NFTs</h3>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-[#FF00FF] to-[#6C63FF] text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                View Collection
              </motion.button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {nfts.map((nft, index) => (
                <NFTCard 
                  key={nft.id} 
                  nft={nft} 
                  delay={1.4 + index * 0.1}
                  onNFTClick={(name) => toast.success('NFT Selected!', `You clicked on ${name}`)}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function NFTCard({ nft, delay, onNFTClick }: { 
  nft: typeof nfts[0], 
  delay: number,
  onNFTClick: (name: string) => void 
}) {
  const getRarityColors = (rarity: string) => {
    switch(rarity.toLowerCase()) {
      case 'legendary':
        return { bg: 'from-[#FF00FF]/40 to-[#FFD700]/40', border: 'border-[#FF00FF]/50', text: 'text-[#FF00FF]' };
      case 'epic':
        return { bg: 'from-[#6C63FF]/40 to-[#9333EA]/40', border: 'border-[#6C63FF]/50', text: 'text-[#6C63FF]' };
      case 'rare':
        return { bg: 'from-[#00FFFF]/40 to-[#0EA5E9]/40', border: 'border-[#00FFFF]/50', text: 'text-[#00FFFF]' };
      default:
        return { bg: 'from-white/20 to-gray-500/20', border: 'border-white/30', text: 'text-white' };
    }
  };

  const colors = getRarityColors(nft.rarity);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      onClick={() => onNFTClick(nft.name)}
      whileHover={{ scale: 1.05, rotateY: 5 }}
      whileTap={{ scale: 0.98 }}
      className="relative group cursor-pointer"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${colors.bg} rounded-xl blur-lg group-hover:blur-xl transition-all`} />
      <div className={`relative backdrop-blur-xl bg-white/10 border ${colors.border} rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300`}>
        <div className="aspect-square relative overflow-hidden">
          <ImageWithFallback 
            src={nft.image} 
            alt={nft.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className={`absolute top-2 right-2 md:top-3 md:right-3 px-2 py-1 rounded-full text-xs font-semibold bg-black/60 ${colors.text} backdrop-blur-sm`}>
            {nft.rarity}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <div className="p-3 md:p-4">
          <div className="text-sm md:text-base text-white font-semibold mb-1">{nft.name}</div>
          <div className={`text-xs ${colors.text} opacity-80`}>{nft.description}</div>
        </div>
      </div>
    </motion.div>
  );
}
