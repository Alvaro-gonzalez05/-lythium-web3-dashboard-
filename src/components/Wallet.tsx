import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Send, Download, Lock, ArrowUpRight, ArrowDownLeft, Zap } from 'lucide-react';
import { useAppToast } from '../App';

const transactions = [
  { id: 1, type: 'received', amount: '+250 LYT', from: '0x742d...3f4a', time: '2 hours ago' },
  { id: 2, type: 'sent', amount: '-150 LYT', to: '0x8a1c...7b2d', time: '5 hours ago' },
  { id: 3, type: 'received', amount: '+500 LYT', from: 'Mission Reward', time: '1 day ago' },
  { id: 4, type: 'sent', amount: '-320 LYT', to: 'NFT Purchase', time: '2 days ago' },
  { id: 5, type: 'received', amount: '+180 LYT', from: '0x3d2b...9c1e', time: '3 days ago' },
];

export default function Wallet() {
  const [activeTab, setActiveTab] = useState<'overview' | 'send' | 'receive'>('overview');
  const [amount, setAmount] = useState('');
  const [address, setAddress] = useState('');
  const { toast } = useAppToast();

  const handleSend = () => {
    if (!amount || !address) {
      toast.error('Missing Information', 'Please fill in all fields');
      return;
    }
    toast.success('Transaction Sent!', `Sending ${amount} LYT to ${address.slice(0, 6)}...${address.slice(-4)}`);
    setAmount('');
    setAddress('');
    setTimeout(() => setActiveTab('overview'), 500);
  };

  const handleSecure = () => {
    toast.info('Security', 'Opening security settings...');
  };

  const handleTransactionClick = (tx: typeof transactions[0]) => {
    const type = tx.type === 'received' ? 'Received from' : 'Sent to';
    const target = tx.type === 'received' ? tx.from : tx.to;
    toast.info('Transaction Details', `${type}: ${target} • ${tx.amount}`);
  };

  const handleQuickAmount = (value: string) => {
    setAmount(value);
    toast.success('Amount Set', `Amount set to ${value} LYT`);
  };

  const handleBalanceClick = () => {
    toast.info('Balance Details', 'Balance: 12,450 LYT • $24,900 USD');
  };

  const handleCopyWallet = () => {
    navigator.clipboard.writeText('0x7a3d9c2f');
    toast.success('Copied!', 'Wallet address copied to clipboard!');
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
          className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#00FFFF]/15 rounded-full blur-[120px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-[#6C63FF]/15 rounded-full blur-[120px]"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{ duration: 8, repeat: Infinity, delay: 3 }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Enhanced Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <motion.h1 
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{
              background: 'linear-gradient(135deg, #00FFFF 0%, #6C63FF 50%, #FF00FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 0 30px rgba(0, 255, 255, 0.5)',
              filter: 'drop-shadow(0 0 20px rgba(108, 99, 255, 0.4))'
            }}
          >
            Wallet
          </motion.h1>
          <p className="text-xl text-[#00FFFF]/90">Manage your digital assets</p>
        </motion.div>

        {/* Balance Orb */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="relative mb-8"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF]/30 to-[#00FFFF]/30 rounded-3xl blur-2xl" />
          <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 hover:border-[#6C63FF]/50 transition-all">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              {/* 3D Balance Orb */}
              <div className="relative w-48 h-48">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0 rounded-full border-2 border-[#6C63FF]/20"
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.3, 0, 0.3],
                      rotate: [0, 90, 180],
                    }}
                    transition={{
                      duration: 4,
                      delay: i * 0.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                ))}
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-[#6C63FF] via-[#00FFFF] to-[#FF00FF] opacity-50 blur-xl"
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 360],
                  }}
                  transition={{
                    scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                    rotate: { duration: 15, repeat: Infinity, ease: "linear" }
                  }}
                />
                <div className="absolute inset-8 rounded-full bg-gradient-to-tl from-[#00FFFF] to-[#6C63FF] blur-lg" />
                <div className="absolute inset-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Zap className="w-12 h-12 text-white" />
                </div>
              </div>

              {/* Balance Info */}
              <div className="text-center md:text-right">
                <div className="text-[#E3E3E3]/60 mb-2">Total Balance</div>
                <motion.div 
                  onClick={handleBalanceClick}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="text-5xl md:text-6xl mb-4 text-white bg-gradient-to-r from-[#6C63FF] via-[#00FFFF] to-[#FF00FF] bg-clip-text text-transparent cursor-pointer"
                >
                  12,450
                </motion.div>
                <div className="text-xl text-[#E3E3E3]/80 mb-6">LYTHIUM (LYT)</div>
                <motion.div 
                  className="text-sm text-[#E3E3E3]/60 cursor-pointer hover:text-[#00FFFF] transition-colors"
                  onClick={handleCopyWallet}
                  whileHover={{ scale: 1.05 }}
                >
                  Wallet: <span className="text-[#00FFFF]">0x7a3d...9c2f</span>
                </motion.div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
              <motion.button
                onClick={() => setActiveTab('send')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative group px-6 py-4 rounded-xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#6C63FF] to-[#FF00FF]" />
                <span className="relative z-10 flex items-center justify-center gap-2 text-white">
                  <Send className="w-5 h-5" />
                  Send
                </span>
              </motion.button>

              <motion.button
                onClick={() => setActiveTab('receive')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="backdrop-blur-xl bg-white/10 border border-white/20 px-6 py-4 rounded-xl text-white hover:border-[#00FFFF]/50 transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Receive
              </motion.button>

              <motion.button
                onClick={handleSecure}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="backdrop-blur-xl bg-white/10 border border-white/20 px-6 py-4 rounded-xl text-white hover:border-[#6C63FF]/50 transition-all flex items-center justify-center gap-2 col-span-2 md:col-span-1"
              >
                <Lock className="w-5 h-5" />
                Secure
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'send' && (
            <motion.div
              key="send"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="relative mb-8"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF]/20 to-[#FF00FF]/20 rounded-2xl blur-xl" />
              <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="text-xl mb-6 text-white">Send LYT</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-[#E3E3E3]/60 mb-2">Recipient Address</label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="0x..."
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-[#E3E3E3]/40 focus:outline-none focus:border-[#6C63FF]/50 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[#E3E3E3]/60 mb-2">Amount</label>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-[#E3E3E3]/40 focus:outline-none focus:border-[#6C63FF]/50 transition-all"
                    />
                    <div className="flex gap-2 mt-2">
                      {['100', '500', '1000'].map((val) => (
                        <motion.button
                          key={val}
                          onClick={() => handleQuickAmount(val)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 px-3 py-1 text-xs bg-white/5 border border-white/10 rounded-lg text-[#00FFFF] hover:border-[#00FFFF]/50 transition-all"
                        >
                          {val}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <motion.button
                      onClick={handleSend}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-[#6C63FF] to-[#FF00FF] rounded-lg text-white"
                    >
                      Confirm Send
                    </motion.button>
                    <motion.button
                      onClick={() => setActiveTab('overview')}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-6 py-3 backdrop-blur-xl bg-white/5 border border-white/10 rounded-lg text-white hover:border-[#6C63FF]/50 transition-all"
                    >
                      Cancel
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'receive' && (
            <motion.div
              key="receive"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="relative mb-8"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#00FFFF]/20 to-[#6C63FF]/20 rounded-2xl blur-xl" />
              <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
                <h3 className="text-xl mb-6 text-white">Receive LYT</h3>
                <div className="w-48 h-48 mx-auto mb-6 bg-white rounded-xl p-4">
                  <div className="w-full h-full bg-gradient-to-br from-[#6C63FF] to-[#00FFFF] opacity-20" />
                </div>
                <div className="text-[#00FFFF] mb-4">0x7a3d...9c2f</div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    toast.success('Address Copied!', 'Wallet address copied to clipboard!');
                    setActiveTab('overview');
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-[#00FFFF] to-[#6C63FF] rounded-lg text-white"
                >
                  Copy Address
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF]/20 to-[#00FFFF]/20 rounded-2xl blur-xl" />
          <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#6C63FF]/50 transition-all">
            <h3 className="text-xl mb-6 text-white">Recent Transactions</h3>
            <div className="space-y-3">
              {transactions.map((tx, i) => (
                <motion.div
                  key={tx.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleTransactionClick(tx)}
                  whileHover={{ x: 5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-between p-4 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl hover:border-[#6C63FF]/30 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      tx.type === 'received' 
                        ? 'bg-[#00FFFF]/20 text-[#00FFFF]' 
                        : 'bg-[#FF00FF]/20 text-[#FF00FF]'
                    }`}>
                      {tx.type === 'received' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="text-white">{tx.type === 'received' ? tx.from : tx.to}</div>
                      <div className="text-sm text-[#E3E3E3]/60">{tx.time}</div>
                    </div>
                  </div>
                  <div className={`${
                    tx.type === 'received' ? 'text-[#00FFFF]' : 'text-[#FF00FF]'
                  }`}>
                    {tx.amount}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
