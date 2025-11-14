import { useState, Suspense, lazy, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import OnboardingScreen from './components/OnboardingScreen';
import Navigation from './components/Navigation';
import { ToastManager, useToast } from './components/ToastManager';

// Lazy loading de componentes pesados
const Dashboard = lazy(() => import('./components/Dashboard'));
const Wallet = lazy(() => import('./components/Wallet'));
const Challenges = lazy(() => import('./components/Challenges'));
const Marketplace = lazy(() => import('./components/Marketplace'));
const Profile = lazy(() => import('./components/Profile'));

// Context para compartir el sistema de notificaciones
const ToastContext = createContext<ReturnType<typeof useToast> | null>(null);

export const useAppToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useAppToast must be used within ToastProvider');
  return context;
};

export type Screen = 'onboarding' | 'dashboard' | 'wallet' | 'challenges' | 'marketplace' | 'profile';

// Componente de loading optimizado
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <motion.div
      className="w-12 h-12 border-4 border-[#6C63FF]/30 border-t-[#6C63FF] rounded-full"
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
    />
  </div>
);

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [isConnected, setIsConnected] = useState(false);
  const toastManager = useToast();

  const handleConnect = () => {
    setIsConnected(true);
    setCurrentScreen('dashboard');
    toastManager.toast.success(
      'Wallet Connected!', 
      'Welcome to LYTHIUM - Your journey begins now!'
    );
  };

  const handleScreenChange = (screen: Screen) => {
    setCurrentScreen(screen);
    // Removed toast notification for screen changes to avoid UI clutter
  };

  return (
    <ToastContext.Provider value={toastManager}>
      <div className="relative min-h-screen overflow-hidden">
        {/* Conditional Background */}
        {currentScreen === 'onboarding' ? (
          <>
            {/* HD Background Image - Only for Onboarding */}
            <div 
              className="fixed inset-0 w-full h-full"
              style={{
                backgroundImage: `url('https://i.pinimg.com/originals/d8/8c/a9/d88ca95873d7e7f5625734c546778df8.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center 40%',
                backgroundRepeat: 'no-repeat',
                backgroundAttachment: 'fixed',
                imageRendering: '-webkit-optimize-contrast',
                WebkitBackfaceVisibility: 'hidden',
                backfaceVisibility: 'hidden',
                WebkitTransform: 'translateZ(0) scale(1.02)',
                transform: 'translateZ(0) scale(1.02)',
                filter: 'contrast(1.15) saturate(1.3) brightness(0.7)',
                WebkitFilter: 'contrast(1.15) saturate(1.3) brightness(0.7)',
                willChange: 'transform'
              }}
            />
            
            {/* Overlay para mejor contraste del texto */}
            <div className="fixed inset-0 bg-black/35" />
          </>
        ) : (
          <>
            {/* Dark Gradient Background - For all other screens */}
            <div className="fixed inset-0 bg-gradient-to-br from-[#000814] via-[#001233] to-[#000814]" />
          </>
        )}
        
        {/* Minimal ambient effects */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <motion.div
            className="absolute top-0 left-1/4 w-96 h-96 bg-[#6C63FF]/5 rounded-full blur-[120px]"
            style={{ willChange: 'transform' }}
            animate={{
              x: [0, 80, 0],
              y: [0, 40, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#00FFFF]/5 rounded-full blur-[120px]"
            style={{ willChange: 'transform' }}
            animate={{
              x: [0, -80, 0],
              y: [0, -40, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        {/* Main content */}
        <div className="relative z-10">
          {isConnected && currentScreen !== 'onboarding' && (
            <Navigation 
              currentScreen={currentScreen} 
              setCurrentScreen={handleScreenChange}
            />
          )}

          <AnimatePresence mode="wait">
            {currentScreen === 'onboarding' && (
              <OnboardingScreen key="onboarding" onConnect={handleConnect} />
            )}
            {currentScreen === 'dashboard' && (
              <Suspense fallback={<LoadingSpinner />}>
                <Dashboard key="dashboard" />
              </Suspense>
            )}
            {currentScreen === 'wallet' && (
              <Suspense fallback={<LoadingSpinner />}>
                <Wallet key="wallet" />
              </Suspense>
            )}
            {currentScreen === 'challenges' && (
              <Suspense fallback={<LoadingSpinner />}>
                <Challenges key="challenges" />
              </Suspense>
            )}
            {currentScreen === 'marketplace' && (
              <Suspense fallback={<LoadingSpinner />}>
                <Marketplace key="marketplace" />
              </Suspense>
            )}
            {currentScreen === 'profile' && (
              <Suspense fallback={<LoadingSpinner />}>
                <Profile key="profile" />
              </Suspense>
            )}
          </AnimatePresence>
        </div>

        {/* Toast Manager */}
        <ToastManager toasts={toastManager.toasts} removeToast={toastManager.removeToast} />
      </div>
    </ToastContext.Provider>
  );
}
