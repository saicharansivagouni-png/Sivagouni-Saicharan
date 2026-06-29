import React from 'react';
import { 
  Utensils, Sparkles, ChefHat, Truck, Award, Calculator, 
  UserCircle, ShieldCheck, LogOut, History, QrCode, 
  UserPlus, Crown, Zap, Compass, Grid, Menu
} from 'lucide-react';
import { UserAccount } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenBooking: () => void;
  xp: number;
  currentUser?: UserAccount | null;
  onOpenAuth: (role?: 'guest' | 'admin') => void;
  onLogout: () => void;
  onOpenRegister?: () => void;
  onOpenPayment?: () => void;
  onOpenFeatureHub?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenBooking,
  xp,
  currentUser,
  onOpenAuth,
  onLogout,
  onOpenRegister,
  onOpenPayment,
  onOpenFeatureHub
}) => {
  const navItems = [
    { id: 'aetheria', label: '✨ Aetheria Sandbox', icon: Zap },
    ...(currentUser?.role === 'admin' ? [{ id: 'admin-portal', label: 'Admin Portal', icon: ShieldCheck }] : []),
    { id: 'dashboard', label: 'Dashboard', icon: Utensils },
    { id: 'vip-studio', label: '👑 VIP Gastronomy', icon: Crown },
    { id: 'order-history', label: 'Order History', icon: History },
    { id: 'payment-sector', label: 'Payment & QR', icon: QrCode },
    { id: 'ai-planner', label: 'AI Planner', icon: Sparkles },
    { id: 'custom-menu', label: 'Custom Menus', icon: ChefHat },
    { id: 'tracking', label: 'Live Tracking', icon: Truck },
    { id: 'loyalty', label: `Rewards (${xp} XP)`, icon: Award },
    { id: 'pricing', label: 'Calculator', icon: Calculator },
  ];

  return (
    <>
      {/* 1. DESKTOP HEADER (MD & ABOVE) */}
      <header className="hidden md:flex bento-item !bg-transparent !border-none !shadow-none !p-0 flex-row items-center justify-between gap-4 mb-2 col-span-full">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
          <div className="w-10 h-10 bg-[#E67E22] rounded-xl flex items-center justify-center text-white font-black shadow-md">
            IB
          </div>
          <div>
            <div className="logo leading-none">
              INTI <span className="accent-text">BHOJANAM</span>
            </div>
            <div className="text-xs text-gray-500 font-semibold tracking-wider">
              ఇంటి భోజనం • AI CATERING & EVENT PLANNER
            </div>
          </div>
        </div>

        <nav className="flex items-center gap-1 md:gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'payment-sector' && onOpenPayment) {
                    onOpenPayment();
                  } else {
                    setActiveTab(item.id);
                  }
                }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? item.id === 'aetheria'
                      ? 'bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-600 text-black font-black shadow-lg shadow-cyan-500/40 animate-pulse'
                      : item.id === 'vip-studio'
                      ? 'bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#B8860B] text-black font-black shadow-lg shadow-amber-500/30'
                      : 'bg-[#E67E22] text-white shadow-sm'
                    : item.id === 'aetheria'
                    ? 'bg-[#0a0a12] text-cyan-400 font-black border border-cyan-500/60 hover:bg-black shadow-md shadow-cyan-500/20'
                    : item.id === 'vip-studio'
                    ? 'bg-[#12100E] text-[#FFD700] font-black border border-[#D4AF37]/60 hover:bg-black shadow-md shadow-amber-500/10'
                    : item.id === 'admin-portal'
                    ? 'bg-[#2D3436] text-amber-300 font-bold hover:bg-black'
                    : item.id === 'payment-sector'
                    ? 'bg-amber-100/80 text-[#E67E22] font-black border border-amber-200 hover:bg-amber-100'
                    : 'text-gray-700 hover:bg-[#E5E1DA]/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          {currentUser ? (
            <div className="flex items-center gap-2 pl-2 pr-1.5 py-1 bg-white border border-[#E5E1DA] rounded-full shadow-sm">
              <img
                src={currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                alt={currentUser.name}
                className="w-7 h-7 rounded-full object-cover"
              />
              <div className="text-left hidden sm:block">
                <span className="text-xs font-bold text-gray-900 block leading-none max-w-[100px] truncate">
                  {currentUser.name}
                </span>
                <span className="text-[9px] font-semibold text-[#E67E22] uppercase">
                  {currentUser.role === 'admin' ? 'Kitchen Admin' : 'Guest'}
                </span>
              </div>
              <button
                onClick={onLogout}
                title="Sign Out"
                className="p-1.5 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-full transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                onClick={onOpenRegister}
                className="px-3.5 py-2 bg-gradient-to-r from-[#FF9933] to-[#E67E22] hover:from-[#E67E22] hover:to-[#D35400] text-white rounded-full text-xs font-black shadow-sm flex items-center gap-1 transition-all cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Sign Up</span>
              </button>
              <button
                onClick={() => onOpenAuth('guest')}
                className="px-4 py-2 bg-white hover:bg-gray-50 border border-[#E5E1DA] rounded-full text-xs font-bold text-gray-700 shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <UserCircle className="w-4 h-4 text-[#E67E22]" />
                <span>Login</span>
              </button>
            </div>
          )}

          <button
            onClick={onOpenBooking}
            className="btn-pill-accent !py-2.5 !px-5 text-sm font-bold whitespace-nowrap flex items-center gap-2 cursor-pointer animate-pulse"
          >
            <Sparkles className="w-4 h-4" />
            <span>Book Event</span>
          </button>
        </div>
      </header>

      {/* 2. MOBILE HEADER & NAVIGATION (MD & BELOW) */}
      <header className="flex md:hidden items-center justify-between p-3.5 bg-white border border-[#E5E1DA] rounded-2xl shadow-sm mb-3 w-full shrink-0 col-span-full">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
          <div className="w-8 h-8 bg-[#E67E22] rounded-lg flex items-center justify-center text-white font-black text-xs shadow-sm">
            IB
          </div>
          <div>
            <div className="text-sm font-extrabold text-gray-900 leading-none">
              INTI <span className="text-[#E67E22]">BHOJANAM</span>
            </div>
            <div className="text-[8px] text-gray-400 font-bold tracking-wider mt-0.5">
              AI EVENT PLATTER
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Glowing Directory Hub Button */}
          <button
            onClick={onOpenFeatureHub}
            className="px-3 py-1.5 bg-amber-50 border border-amber-200 hover:bg-amber-100 text-[#E67E22] rounded-full text-[10px] font-black flex items-center gap-1 transition-all cursor-pointer shadow-sm animate-pulse"
          >
            <Compass className="w-3 h-3 text-[#E67E22]" />
            <span>FEATURE HUB</span>
          </button>

          {currentUser ? (
            <div className="flex items-center gap-1.5 p-1 bg-gray-50 border border-gray-100 rounded-full">
              <img
                src={currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                alt={currentUser.name}
                className="w-5.5 h-5.5 rounded-full object-cover"
              />
              <button
                onClick={onLogout}
                className="p-1 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-full transition-colors cursor-pointer"
                title="Sign Out"
              >
                <LogOut className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => onOpenAuth('guest')}
              className="p-1.5 bg-gray-50 border border-gray-200 rounded-full text-gray-600 shadow-sm cursor-pointer"
              title="Login"
            >
              <UserCircle className="w-4 h-4 text-[#E67E22]" />
            </button>
          )}

          <button
            onClick={onOpenBooking}
            className="px-3 py-1.5 bg-[#E67E22] hover:bg-[#D35400] text-white rounded-full text-[10px] font-black flex items-center gap-1 transition-all cursor-pointer"
          >
            <Sparkles className="w-3 h-3" />
            <span>Book</span>
          </button>
        </div>
      </header>

      {/* 3. MOBILE FLOATING GLASS BOTTOM NAVIGATION BAR (FIXED AT BOTTOM) */}
      <div className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-md bg-white/80 border border-gray-200/80 backdrop-blur-xl rounded-full shadow-2xl p-1.5 flex items-center justify-between border-b-2">
        {[
          { id: 'dashboard', label: 'Home', icon: Utensils },
          { id: 'vip-studio', label: 'VIP Studio', icon: Crown },
          { id: 'aetheria', label: 'Sandbox', icon: Zap },
          { id: 'pricing', label: 'Budget', icon: Calculator },
        ].map((tab) => {
          const Icon = tab.icon;
          const isCurr = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2 px-1 flex flex-col items-center gap-1 rounded-full transition-all cursor-pointer ${
                isCurr
                  ? tab.id === 'aetheria'
                    ? 'bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-600 text-black font-extrabold shadow shadow-cyan-500/20'
                    : tab.id === 'vip-studio'
                    ? 'bg-gradient-to-br from-[#D4AF37] to-[#B8860B] text-black font-extrabold shadow shadow-amber-500/20'
                    : 'bg-[#E67E22] text-white font-bold'
                  : tab.id === 'aetheria'
                  ? 'text-cyan-400 hover:bg-cyan-50/20'
                  : tab.id === 'vip-studio'
                  ? 'text-amber-500 hover:bg-amber-50/20'
                  : 'text-gray-500 hover:bg-gray-100/50'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="text-[9px] font-bold tracking-tight">{tab.label}</span>
            </button>
          );
        })}

        {/* Dynamic Mobile More Features trigger button */}
        <button
          onClick={onOpenFeatureHub}
          className="flex-1 py-2 px-1 flex flex-col items-center gap-1 rounded-full text-gray-500 hover:bg-gray-100/50 cursor-pointer"
        >
          <Menu className="w-4 h-4 text-[#E67E22] shrink-0 animate-pulse" />
          <span className="text-[9px] font-black tracking-tight text-[#E67E22]">Explore</span>
        </button>
      </div>
    </>
  );
};

