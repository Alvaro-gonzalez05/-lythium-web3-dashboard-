import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Search, Filter, Star, TrendingUp, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useAppToast } from '../App';

const nfts = [
  {
    id: 1,
    name: 'Angel Warrior #2847',
    artist: 'SamyByers',
    price: '450 LYT',
    rarity: 'Legendary',
    image: 'https://i.pinimg.com/736x/b3/33/89/b33389a5b23c78190c76279f6450e6a0.jpg',
    trending: true,
  },
  {
    id: 2,
    name: 'Golden Goddess #891',
    artist: 'AI_ArtCollector',
    price: '320 LYT',
    rarity: 'Epic',
    image: 'https://i.pinimg.com/736x/42/80/21/428021e123b5f7ea7132076b8cf80a1c.jpg',
    trending: false,
  },
  {
    id: 3,
    name: 'Lioness Warrior #3421',
    artist: 'Moonzinha',
    price: '280 LYT',
    rarity: 'Rare',
    image: 'https://i.pinimg.com/736x/05/9a/01/059a01b74ad87baec1e6485d0648fe7b.jpg',
    trending: true,
  },
  {
    id: 4,
    name: 'Epic Athena #1654',
    artist: 'NguyenThuat',
    price: '550 LYT',
    rarity: 'Legendary',
    image: 'https://i.pinimg.com/736x/8d/aa/1f/8daa1fceeadc6e4a62931412f4171977.jpg',
    trending: false,
  },
  {
    id: 5,
    name: 'Mystical Warrior #7823',
    artist: 'DigitalSage',
    price: '390 LYT',
    rarity: 'Epic',
    image: 'https://i.pinimg.com/736x/45/f3/fd/45f3fd9250918084d15a1d6190fe7c5a.jpg',
    trending: true,
  },
  {
    id: 6,
    name: 'Celestial Guardian #4192',
    artist: 'CosmicArts',
    price: '470 LYT',
    rarity: 'Legendary',
    image: 'https://i.pinimg.com/736x/01/53/0d/01530d611a17da65959fcdbff1579be1.jpg',
    trending: false,
  },
];

const filters = ['All', 'Legendary', 'Epic', 'Rare', 'Trending'];

export default function Marketplace() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [selectedNFT, setSelectedNFT] = useState<typeof nfts[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { toast } = useAppToast();

  const filteredNFTs = nfts.filter(nft => {
    const matchesFilter = selectedFilter === 'All' || 
                         selectedFilter === nft.rarity ||
                         (selectedFilter === 'Trending' && nft.trending);
    const matchesSearch = nft.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         nft.artist.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handlePurchase = (nft: typeof nfts[0]) => {
    toast.success('NFT Purchased!', `Successfully purchased ${nft.name} for ${nft.price}!`);
    setSelectedNFT(null);
  };

  const handleFavorite = (nft: typeof nfts[0]) => {
    toast.success('Added to Favorites!', `${nft.name} added to your collection!`);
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
            NFT Marketplace
          </h1>
          <p className="text-[#E3E3E3]/60">Own the digital realm.</p>
        </motion.div>

        {/* Search & Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 space-y-4"
        >
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#E3E3E3]/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search NFTs, artists..."
              className="w-full pl-12 pr-4 py-4 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-[#E3E3E3]/40 focus:outline-none focus:border-[#6C63FF]/50 transition-all"
            />
          </div>

          {/* Filter Chips */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-[#E3E3E3]/60 flex-shrink-0" />
            {filters.map((filter) => (
              <motion.button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-lg whitespace-nowrap transition-all ${
                  selectedFilter === filter
                    ? 'bg-gradient-to-r from-[#6C63FF] to-[#00FFFF] text-white'
                    : 'backdrop-blur-xl bg-white/5 border border-white/10 text-[#E3E3E3]/60 hover:border-[#6C63FF]/50'
                }`}
              >
                {filter}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* NFT Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNFTs.map((nft, i) => (
            <NFTCard
              key={nft.id}
              nft={nft}
              delay={i * 0.1}
              onClick={() => setSelectedNFT(nft)}
              onFavorite={() => handleFavorite(nft)}
            />
          ))}
        </div>

        {filteredNFTs.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Sparkles className="w-16 h-16 mx-auto mb-4 text-[#6C63FF]/40" />
            <p className="text-xl text-[#E3E3E3]/60">No NFTs found</p>
          </motion.div>
        )}
      </div>

      {/* NFT Detail Modal */}
      <AnimatePresence>
        {selectedNFT && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedNFT(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF]/30 to-[#00FFFF]/30 rounded-3xl blur-2xl" />
              <div className="relative backdrop-blur-2xl bg-white/10 border border-white/20 rounded-3xl overflow-hidden">
                <div className="grid md:grid-cols-2 gap-6 p-6 md:p-8">
                  {/* Image */}
                  <motion.div
                    whileHover={{ rotateY: 5, rotateX: 5 }}
                    className="relative aspect-square rounded-2xl overflow-hidden"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <ImageWithFallback
                      src={selectedNFT.image}
                      alt={selectedNFT.name}
                      className="w-full h-full object-cover"
                    />
                    {selectedNFT.trending && (
                      <div className="absolute top-4 right-4 px-3 py-1 backdrop-blur-xl bg-white/20 rounded-full border border-white/30 flex items-center gap-1">
                        <TrendingUp className="w-4 h-4 text-[#00FFFF]" />
                        <span className="text-sm text-white">Trending</span>
                      </div>
                    )}
                  </motion.div>

                  {/* Details */}
                  <div className="flex flex-col">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h2 className="text-3xl mb-2 text-white">{selectedNFT.name}</h2>
                          <p className="text-[#00FFFF]">by {selectedNFT.artist}</p>
                        </div>
                        <div className={`px-4 py-2 rounded-xl backdrop-blur-xl bg-white/10 border ${
                          selectedNFT.rarity === 'Legendary' ? 'border-[#FF00FF]/50 text-[#FF00FF]' :
                          selectedNFT.rarity === 'Epic' ? 'border-[#6C63FF]/50 text-[#6C63FF]' :
                          'border-[#00FFFF]/50 text-[#00FFFF]'
                        }`}>
                          {selectedNFT.rarity}
                        </div>
                      </div>

                      <div className="space-y-4 mb-6">
                        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4">
                          <div className="text-sm text-[#E3E3E3]/60 mb-1">Current Price</div>
                          <div className="text-3xl text-white">{selectedNFT.price}</div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4">
                            <div className="text-sm text-[#E3E3E3]/60 mb-1">Edition</div>
                            <div className="text-white">1 of 1</div>
                          </div>
                          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4">
                            <div className="text-sm text-[#E3E3E3]/60 mb-1">Chain</div>
                            <div className="text-white">LYTHIUM</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <motion.button
                        onClick={() => handlePurchase(selectedNFT)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 py-4 bg-gradient-to-r from-[#6C63FF] to-[#FF00FF] rounded-xl text-white"
                      >
                        Purchase Now
                      </motion.button>
                      <motion.button
                        onClick={() => setSelectedNFT(null)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="px-6 py-4 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl text-white hover:border-[#6C63FF]/50 transition-all"
                      >
                        Close
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

interface NFTCardProps {
  nft: typeof nfts[0];
  delay: number;
  onClick: () => void;
  onFavorite: () => void;
}

function NFTCard({ nft, delay, onClick, onFavorite }: NFTCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      whileHover={{ scale: 1.05, rotateY: 5 }}
      onClick={onClick}
      className="relative group cursor-pointer"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF]/30 to-[#00FFFF]/30 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
      
      <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden">
          <ImageWithFallback
            src={nft.image}
            alt={nft.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* Rarity badge */}
          <div className={`absolute top-4 left-4 px-3 py-1 rounded-full backdrop-blur-xl bg-white/20 border flex items-center gap-1 ${
            nft.rarity === 'Legendary' ? 'border-[#FF00FF]/50' :
            nft.rarity === 'Epic' ? 'border-[#6C63FF]/50' :
            'border-[#00FFFF]/50'
          }`}>
            <Star className="w-3 h-3" style={{ 
              color: nft.rarity === 'Legendary' ? '#FF00FF' :
                     nft.rarity === 'Epic' ? '#6C63FF' : '#00FFFF'
            }} />
            <span className="text-xs text-white">{nft.rarity}</span>
          </div>

          {/* Trending badge */}
          {nft.trending && (
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full backdrop-blur-xl bg-white/20 border border-[#00FFFF]/50 flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-[#00FFFF]" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="text-lg mb-1 text-white truncate">{nft.name}</h3>
          <p className="text-sm text-[#E3E3E3]/60 mb-3">by {nft.artist}</p>
          
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-[#E3E3E3]/60">Price</div>
              <div className="text-[#00FFFF]">{nft.price}</div>
            </div>
            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                onFavorite();
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 backdrop-blur-xl bg-white/10 border border-white/20 rounded-lg hover:border-[#6C63FF]/50 transition-all"
            >
              <Star className="w-5 h-5 text-[#6C63FF]" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
