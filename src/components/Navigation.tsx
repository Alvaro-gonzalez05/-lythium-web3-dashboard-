import { motion } from "motion/react";
import { Home, Wallet, Target, ShoppingBag, User } from "lucide-react";
import { Screen } from "../App";

interface NavigationProps {
  currentScreen: Screen;
  setCurrentScreen: (screen: Screen) => void;
}

export default function Navigation({ currentScreen, setCurrentScreen }: NavigationProps) {
  const navItems = [
    { id: "dashboard" as Screen, icon: Home, label: "Dashboard" },
    { id: "wallet" as Screen, icon: Wallet, label: "Wallet" },
    { id: "challenges" as Screen, icon: Target, label: "Challenges" },
    { id: "marketplace" as Screen, icon: ShoppingBag, label: "Market" },
    { id: "profile" as Screen, icon: User, label: "Profile" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 hidden md:block"
      >
        <div className="backdrop-blur-xl bg-black/30 border-b border-white/20 shadow-2xl">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6C63FF] via-[#00FFFF] to-[#FF00FF] flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <span className="text-2xl text-white font-bold tracking-wide">LYTHIUM</span>
            </div>
            <div className="flex items-center gap-2">
              {navItems.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => setCurrentScreen(item.id)}
                  className={`relative px-6 py-3 rounded-xl transition-all duration-300 ${
                    currentScreen === item.id
                      ? "text-white bg-gradient-to-r from-[#6C63FF]/30 to-[#00FFFF]/30 border border-[#00FFFF]/40"
                      : "text-[#E3E3E3]/70 hover:text-white"
                  }`}
                >
                  <div className="relative flex items-center gap-2 z-10">
                    <item.icon className={`w-5 h-5 ${currentScreen === item.id ? "text-[#00FFFF]" : ""}`} />
                    <span className="font-medium">{item.label}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </motion.nav>
      <motion.nav
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
      >
        <div className="backdrop-blur-xl bg-black/40 border-t border-white/20">
          <div className="flex items-center justify-around py-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentScreen(item.id)}
                className={`flex flex-col items-center gap-1 p-2 ${
                  currentScreen === item.id ? "text-[#00FFFF]" : "text-[#E3E3E3]/60"
                }`}
              >
                <item.icon className="w-6 h-6" />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </motion.nav>
    </>
  );
}
