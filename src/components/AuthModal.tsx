import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, User, Phone, Mail, Lock, Sparkles, ChefHat, ArrowRight, CheckCircle2, KeyRound } from 'lucide-react';
import { UserAccount, UserRole } from '../types';

interface AuthModalProps {
  onClose: () => void;
  onLoginSuccess: (user: UserAccount) => void;
  initialRole?: 'guest' | 'admin';
  onSwitchToRegister?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLoginSuccess, initialRole = 'guest', onSwitchToRegister }) => {
  const [activeTab, setActiveTab] = useState<'guest' | 'admin'>(initialRole);

  useEffect(() => {
    setActiveTab(initialRole);
  }, [initialRole]);
  
  // Guest form state
  const [guestName, setGuestName] = useState('Suresh Gouni');
  const [guestPhone, setGuestPhone] = useState('+91 98480 22334');
  const [guestEmail, setGuestEmail] = useState('suresh@gounievents.in');
  
  // Admin form state
  const [adminEmail, setAdminEmail] = useState('dispatch.head@intibhojanam.com');
  const [adminPin, setAdminPin] = useState('8899');
  
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleGuestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestPhone) {
      setErrorMsg('Please enter your name and phone number');
      return;
    }
    setErrorMsg('');
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess({
        id: 'GUST-' + Math.floor(1000 + Math.random() * 9000),
        name: guestName,
        phone: guestPhone,
        email: guestEmail || 'guest@intibhojanam.com',
        role: 'guest',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        loyaltyTier: 'Silver Host'
      });
    }, 600);
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminEmail || !adminPin) {
      setErrorMsg('Please provide admin credentials');
      return;
    }
    if (adminPin !== '8899' && adminPin !== 'admin') {
      setErrorMsg('Invalid Kitchen PIN. Use demo PIN: 8899');
      return;
    }
    setErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess({
        id: 'ADM-KITCHEN-01',
        name: 'Master Chef Rama Rao',
        phone: '+91 99887 76655',
        email: adminEmail,
        role: 'admin',
        avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=150&auto=format&fit=crop&q=80'
      });
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-[28px] max-w-md w-full shadow-2xl border border-[#E5E1DA] overflow-hidden flex flex-col relative my-8">
        
        {/* Header Background */}
        <div className={`p-6 pb-8 transition-colors text-white relative overflow-hidden ${
          activeTab === 'admin' ? 'bg-[#2D3436]' : 'bg-[#E67E22]'
        }`}>
          <div className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-white/10 blur-xl pointer-events-none" />
          
          <div className="flex items-center justify-between mb-4 relative z-10">
            <div className="flex items-center gap-2 bg-black/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase">
              {activeTab === 'admin' ? (
                <>
                  <ChefHat className="w-3.5 h-3.5 text-[#E67E22]" />
                  <span>KITCHEN & DISPATCH PORTAL</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                  <span>HOST & GUEST PORTAL</span>
                </>
              )}
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <h2 className="text-2xl font-black tracking-tight relative z-10">
            {activeTab === 'admin' ? 'Admin Login' : 'Welcome Guest'}
          </h2>
          <p className="text-white/80 text-xs mt-1 relative z-10 font-medium">
            {activeTab === 'admin' 
              ? 'Manage Telugu catering orders, live status updates & pricing.' 
              : 'Sign in to track orders, save customized Telugu feast menus & earn XP.'}
          </p>

          {/* Role Switching Tabs */}
          <div className="grid grid-cols-2 p-1 bg-black/20 backdrop-blur-md rounded-2xl mt-6 relative z-10">
            <button
              type="button"
              onClick={() => { setActiveTab('guest'); setErrorMsg(''); }}
              className={`py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 ${
                activeTab === 'guest' ? 'bg-white text-[#E67E22] shadow-md' : 'text-white/70 hover:text-white'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Guest Login</span>
            </button>
            <button
              type="button"
              onClick={() => { setActiveTab('admin'); setErrorMsg(''); }}
              className={`py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 ${
                activeTab === 'admin' ? 'bg-[#E67E22] text-white shadow-md' : 'text-white/70 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Login</span>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-bold flex items-center gap-2 animate-shake">
              <X className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {activeTab === 'guest' ? (
            <form onSubmit={handleGuestSubmit} className="space-y-4">
              <div>
                <label className="label text-gray-700 font-bold mb-1 block text-xs">Full Name / Host Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Suresh Gouni"
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#E67E22] focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="label text-gray-700 font-bold mb-1 block text-xs">Mobile Number (For Live SMS Updates)</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                  <input
                    type="tel"
                    required
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#E67E22] focus:outline-none transition-all font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="label text-gray-700 font-bold mb-1 block text-xs">Email Address (Optional)</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="suresh@gmail.com"
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#E67E22] focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 bg-[#E67E22] hover:bg-[#D35400] text-white rounded-xl font-black text-sm transition-all shadow-lg hover:shadow-xl active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <span>Signing in...</span>
                  ) : (
                    <>
                      <span>Continue as Guest</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              <div className="p-3 bg-amber-50/80 rounded-xl border border-amber-200/60 mt-4">
                <div className="text-[11px] text-amber-900 font-bold flex items-center gap-1.5 mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#E67E22]" />
                  <span>Instant Guest Perks</span>
                </div>
                <div className="grid grid-cols-2 gap-1 text-[10px] text-amber-800 font-medium">
                  <span className="flex items-center gap-1">✓ +450 Welcome XP</span>
                  <span className="flex items-center gap-1">✓ Live Kitchen Tracker</span>
                  <span className="flex items-center gap-1">✓ Save Custom Menus</span>
                  <span className="flex items-center gap-1">✓ Instant AI Platter Quote</span>
                </div>
              </div>
            </form>
          ) : (
            <form onSubmit={handleAdminSubmit} className="space-y-4">
              <div>
                <label className="label text-gray-700 font-bold mb-1 block text-xs">Admin Official Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    placeholder="kitchen.head@intibhojanam.com"
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#2D3436] focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="label text-gray-700 font-bold text-xs">Kitchen Authorization PIN</label>
                  <span className="text-[11px] text-[#E67E22] font-mono font-bold bg-amber-50 px-2 py-0.5 rounded">Demo PIN: 8899</span>
                </div>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    required
                    value={adminPin}
                    onChange={(e) => setAdminPin(e.target.value)}
                    placeholder="••••"
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#2D3436] focus:outline-none transition-all font-mono tracking-widest"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 bg-[#2D3436] hover:bg-[#1A1A1A] text-white rounded-xl font-black text-sm transition-all shadow-lg hover:shadow-xl active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <span>Verifying Kitchen Access...</span>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4 text-[#E67E22]" />
                      <span>Authenticate Kitchen Admin</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-3 bg-gray-100 rounded-xl border border-gray-200 text-[11px] text-gray-600 font-medium">
                <strong className="text-gray-900 block mb-0.5">🔒 Restricted Catering Control Panel</strong>
                Kitchen managers can update cooking steps, dispatch drivers, review live bookings, and adjust daily platter pricing.
              </div>
            </form>
          )}

          {/* Switch to Register Starting Page */}
          {onSwitchToRegister && (
            <div className="mt-5 p-3.5 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/80 rounded-2xl text-center">
              <p className="text-xs text-gray-700 font-bold mb-1.5">
                New to Inti Bhojanam Catering?
              </p>
              <button
                type="button"
                onClick={onSwitchToRegister}
                className="w-full py-2.5 px-4 bg-white hover:bg-amber-100/50 border border-[#E67E22] text-[#E67E22] font-black text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Create Starting Account / Register Sign Up</span>
              </button>
            </div>
          )}

          {/* Quick demo autofill footer */}
          <div className="mt-6 pt-4 border-t border-gray-100 text-center">
            <span className="text-[11px] text-gray-400 block mb-2">Need quick testing?</span>
            <div className="flex justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('guest');
                  setGuestName('Anand Sharma');
                  setGuestPhone('+91 91234 56789');
                  setGuestEmail('anand.sharma@gmail.com');
                }}
                className="text-xs px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 font-bold text-gray-700 transition-colors"
              >
                Autofill Guest
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('admin');
                  setAdminEmail('master.chef@intibhojanam.com');
                  setAdminPin('8899');
                }}
                className="text-xs px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 font-bold text-[#E67E22] transition-colors"
              >
                Autofill Admin
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
