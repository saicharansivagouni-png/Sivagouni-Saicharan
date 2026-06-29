import React, { useState } from 'react';
import { X, Sparkles, User, ChefHat, Phone, Mail, MapPin, Calendar, Users, ShieldCheck, ArrowRight, CheckCircle2, Award, HeartHandshake } from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserAccount } from '../types';

interface RegisterModalProps {
  onClose: () => void;
  onRegisterSuccess: (user: UserAccount) => void;
  onSwitchToLogin: () => void;
  initialMode?: 'customer' | 'partner';
}

export const RegisterModal: React.FC<RegisterModalProps> = ({
  onClose,
  onRegisterSuccess,
  onSwitchToLogin,
  initialMode = 'customer'
}) => {
  const [activeTab, setActiveTab] = useState<'customer' | 'partner'>(initialMode);
  
  // Customer form state
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [custCity, setCustCity] = useState('Hyderabad');
  const [custEvent, setCustEvent] = useState('Wedding & Reception');
  const [custGuests, setCustGuests] = useState<number>(350);

  // Partner form state
  const [kitchenName, setKitchenName] = useState('');
  const [chefName, setChefName] = useState('');
  const [partnerPhone, setPartnerPhone] = useState('');
  const [fssaiNo, setFssaiNo] = useState('');
  const [partnerCity, setPartnerCity] = useState('Hyderabad');
  const [specialties, setSpecialties] = useState<string[]>(['Andhra Traditional Meals', 'Hyderabadi Dum Biryani']);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const availableSpecialties = [
    'Andhra Traditional Meals',
    'Hyderabadi Dum Biryani',
    'Rayalaseema Spicy Curries',
    'Telangana Tiffins & Snacks',
    'Atreyapuram Pootharekulu & Sweets',
    'Godavari Vegetarian Feast'
  ];

  const toggleSpecialty = (spec: string) => {
    setSpecialties(prev => 
      prev.includes(spec) ? prev.filter(s => s !== spec) : [...prev, spec]
    );
  };

  const handleCustomerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName || !custPhone) {
      setErrorMsg('Please enter your Name and WhatsApp Mobile Number');
      return;
    }
    setErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#E67E22', '#FF9933', '#2ECC71', '#F1C40F']
      });

      setTimeout(() => {
        onRegisterSuccess({
          id: 'HOST-' + Math.floor(1000 + Math.random() * 9000),
          name: custName,
          phone: custPhone,
          email: custEmail || `${custName.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
          role: 'guest',
          city: custCity,
          accountType: 'customer',
          loyaltyTier: 'Silver Host',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
        });
      }, 1200);
    }, 700);
  };

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!kitchenName || !chefName || !partnerPhone) {
      setErrorMsg('Please enter Kitchen Name, Head Chef Name, and Phone');
      return;
    }
    setErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#2D3436', '#E67E22', '#2ECC71']
      });

      setTimeout(() => {
        onRegisterSuccess({
          id: 'PARTNER-' + Math.floor(1000 + Math.random() * 9000),
          name: `${chefName} (${kitchenName})`,
          phone: partnerPhone,
          email: `${kitchenName.toLowerCase().replace(/\s+/g, '')}@intibhojanam.partner`,
          role: 'admin',
          city: partnerCity,
          accountType: 'partner',
          avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=150&auto=format&fit=crop&q=80'
        });
      }, 1200);
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-[32px] max-w-lg w-full shadow-2xl border border-[#E5E1DA] overflow-hidden flex flex-col relative my-8">
        
        {/* Header Gradient Banner */}
        <div className={`p-6 pb-8 transition-colors text-white relative overflow-hidden ${
          activeTab === 'partner' ? 'bg-gradient-to-br from-[#2D3436] to-[#1a1a1a]' : 'bg-gradient-to-br from-[#FF9933] via-[#E67E22] to-[#D35400]'
        }`}>
          <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          
          <div className="flex items-center justify-between mb-4 relative z-10">
            <div className="flex items-center gap-2 bg-black/20 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-extrabold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-amber-200 animate-pulse" />
              <span>ఇంటి భోజనం • STARTING PAGE & SIGN UP</span>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <h2 className="text-2xl lg:text-3xl font-black tracking-tight relative z-10">
            {activeTab === 'customer' ? 'Create Host Account' : 'Partner Kitchen Sign Up'}
          </h2>
          <p className="text-white/90 text-xs mt-1 relative z-10 font-semibold leading-relaxed">
            {activeTab === 'customer'
              ? 'Register to unlock ₹1,000 advance discount, save custom Telugu menus & get live kitchen CCTV updates.'
              : 'Join South India’s premier Telugu catering network. Receive verified host bookings & grow your kitchen revenue.'}
          </p>

          {/* Tab Switcher */}
          <div className="grid grid-cols-2 p-1.5 bg-black/25 backdrop-blur-md rounded-2xl mt-6 relative z-10">
            <button
              type="button"
              onClick={() => { setActiveTab('customer'); setErrorMsg(''); }}
              className={`py-2.5 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 ${
                activeTab === 'customer' ? 'bg-white text-[#E67E22] shadow-lg scale-[1.02]' : 'text-white/80 hover:text-white'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Customer / Host</span>
            </button>
            <button
              type="button"
              onClick={() => { setActiveTab('partner'); setErrorMsg(''); }}
              className={`py-2.5 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 ${
                activeTab === 'partner' ? 'bg-[#E67E22] text-white shadow-lg scale-[1.02]' : 'text-white/80 hover:text-white'
              }`}
            >
              <ChefHat className="w-4 h-4" />
              <span>Catering Partner</span>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 text-gray-800 max-h-[70vh] overflow-y-auto">
          {isSuccess ? (
            <div className="text-center py-8 space-y-4 animate-in zoom-in duration-300">
              <div className="w-20 h-20 rounded-full bg-green-100 text-[#2ECC71] flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-black text-gray-900">
                శుభాకాంక్షలు! Registration Successful
              </h3>
              <p className="text-sm text-gray-600 max-w-md mx-auto font-medium">
                {activeTab === 'customer'
                  ? 'Your host account has been created. ₹1,000 welcome catering credit has been added to your wallet!'
                  : 'Your kitchen partner profile is under verification. You will now be redirected to the Kitchen Admin Dashboard.'}
              </p>
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs font-bold text-[#E67E22]">
                Redirecting to your personalized portal...
              </div>
            </div>
          ) : (
            <>
              {errorMsg && (
                <div className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-bold flex items-center gap-2 animate-shake">
                  <X className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {activeTab === 'customer' ? (
                <form onSubmit={handleCustomerSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-gray-700 mb-1 block">Full Name (Host Name)</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        value={custName}
                        onChange={(e) => setCustName(e.target.value)}
                        placeholder="e.g. Karthik Raju"
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#E67E22] focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1 block">WhatsApp Mobile Number</label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                        <input
                          type="tel"
                          required
                          value={custPhone}
                          onChange={(e) => setCustPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#E67E22] focus:outline-none transition-all font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1 block">City</label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                        <select
                          value={custCity}
                          onChange={(e) => setCustCity(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#E67E22] focus:outline-none transition-all appearance-none"
                        >
                          <option value="Hyderabad">Hyderabad</option>
                          <option value="Vijayawada">Vijayawada</option>
                          <option value="Visakhapatnam">Visakhapatnam</option>
                          <option value="Warangal">Warangal</option>
                          <option value="Tirupati">Tirupati</option>
                          <option value="Bangalore">Bangalore</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 mb-1 block">Email Address (Optional)</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                      <input
                        type="email"
                        value={custEmail}
                        onChange={(e) => setCustEmail(e.target.value)}
                        placeholder="karthik@gmail.com"
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#E67E22] focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-gray-700 mb-1">
                      <span>Expected Celebration Guest Count</span>
                      <span className="text-[#E67E22] font-mono">{custGuests} Guests</span>
                    </div>
                    <input
                      type="range"
                      min={50}
                      max={1500}
                      step={50}
                      value={custGuests}
                      onChange={(e) => setCustGuests(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#E67E22]"
                    />
                  </div>

                  <div className="p-3.5 bg-amber-50/90 rounded-2xl border border-amber-200/80 mt-2">
                    <div className="text-xs text-amber-900 font-extrabold flex items-center gap-1.5 mb-1.5">
                      <Award className="w-4 h-4 text-[#E67E22]" />
                      <span>Welcome Member Benefits</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 text-[11px] text-amber-800 font-semibold">
                      <span>🎁 ₹1,000 Instant Discount</span>
                      <span>📹 Live Kitchen Tracker</span>
                      <span>⭐ +500 Welcome XP</span>
                      <span>🚚 Free Sample Taste Box</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-4 bg-[#E67E22] hover:bg-[#D35400] text-white rounded-xl font-black text-sm transition-all shadow-lg hover:shadow-xl active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer mt-4"
                  >
                    {isLoading ? 'Creating Account...' : 'Register & Claim ₹1,000 Feast Bonus'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <form onSubmit={handlePartnerSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-gray-700 mb-1 block">Catering Kitchen / Business Name</label>
                    <div className="relative">
                      <ChefHat className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        value={kitchenName}
                        onChange={(e) => setKitchenName(e.target.value)}
                        placeholder="e.g. Annapurna Grand Kitchen"
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#2D3436] focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1 block">Master Chef / Owner Name</label>
                      <input
                        type="text"
                        required
                        value={chefName}
                        onChange={(e) => setChefName(e.target.value)}
                        placeholder="e.g. Chef Subba Rao"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#2D3436] focus:outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1 block">WhatsApp Mobile</label>
                      <input
                        type="tel"
                        required
                        value={partnerPhone}
                        onChange={(e) => setPartnerPhone(e.target.value)}
                        placeholder="+91 99887 76655"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#2D3436] focus:outline-none transition-all font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1 block">FSSAI License No.</label>
                      <input
                        type="text"
                        value={fssaiNo}
                        onChange={(e) => setFssaiNo(e.target.value)}
                        placeholder="23621000112233"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-mono font-semibold text-gray-900 focus:bg-white focus:border-[#2D3436] focus:outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-700 mb-1 block">Kitchen Base City</label>
                      <select
                        value={partnerCity}
                        onChange={(e) => setPartnerCity(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#2D3436] focus:outline-none transition-all"
                      >
                        <option value="Hyderabad">Hyderabad</option>
                        <option value="Vijayawada">Vijayawada</option>
                        <option value="Visakhapatnam">Visakhapatnam</option>
                        <option value="Warangal">Warangal</option>
                        <option value="Guntur">Guntur</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 mb-1.5 block">Select Kitchen Specialties</label>
                    <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto p-1">
                      {availableSpecialties.map((spec) => (
                        <label
                          key={spec}
                          onClick={() => toggleSpecialty(spec)}
                          className={`flex items-center gap-2 p-2 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                            specialties.includes(spec) ? 'bg-amber-50 border-[#E67E22] text-[#E67E22]' : 'bg-gray-50 border-gray-200 text-gray-600'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={specialties.includes(spec)}
                            onChange={() => {}}
                            className="accent-[#E67E22] shrink-0 rounded"
                          />
                          <span className="truncate">{spec}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-4 bg-[#2D3436] hover:bg-[#1a1a1a] text-white rounded-xl font-black text-sm transition-all shadow-lg hover:shadow-xl active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer mt-4"
                  >
                    {isLoading ? 'Verifying Kitchen...' : 'Register Kitchen Partner Profile'}
                    <ShieldCheck className="w-4 h-4 text-[#E67E22]" />
                  </button>
                </form>
              )}

              {/* Quick switch to sign in */}
              <div className="mt-6 pt-4 border-t border-gray-100 text-center">
                <p className="text-xs text-gray-600 font-medium">
                  Already registered with Inti Bhojanam?{' '}
                  <button
                    type="button"
                    onClick={onSwitchToLogin}
                    className="text-[#E67E22] font-black hover:underline cursor-pointer"
                  >
                    Sign In Here
                  </button>
                </p>
              </div>

              {/* Demo Autofill footer */}
              <div className="mt-3 text-center">
                <button
                  type="button"
                  onClick={() => {
                    if (activeTab === 'customer') {
                      setCustName('Prasanna Kumar');
                      setCustPhone('+91 94400 11223');
                      setCustEmail('prasanna.kumar@gmail.com');
                      setCustCity('Vijayawada');
                    } else {
                      setKitchenName('Sri Godavari Catering Co.');
                      setChefName('Master Chef Srinivasa Rao');
                      setPartnerPhone('+91 98480 88990');
                      setFssaiNo('13620011000456');
                      setPartnerCity('Vijayawada');
                    }
                  }}
                  className="text-[11px] font-bold text-gray-400 hover:text-gray-600 underline cursor-pointer"
                >
                  ⚡ Autofill Demo Registration Data
                </button>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
};
