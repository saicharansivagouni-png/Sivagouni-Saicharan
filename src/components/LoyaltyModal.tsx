import React, { useState } from 'react';
import { X, Award, Gift, Copy, Check, Users, Sparkles, ChevronRight, Share2, DollarSign } from 'lucide-react';
import { LoyaltyAccount } from '../types';

interface LoyaltyModalProps {
  loyalty: LoyaltyAccount;
  onClose: () => void;
  onRedeem: () => void;
}

export const LoyaltyModal: React.FC<LoyaltyModalProps> = ({ loyalty, onClose, onRedeem }) => {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(loyalty.referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tiers = [
    { name: 'Bronze Caterer', xp: 0, desc: '5% base cashback credits' },
    { name: 'Silver Host', xp: 1500, desc: '15% instant discount voucher', current: true },
    { name: 'Gold Epicure', xp: 3000, desc: 'Free Welcome Drink & Dessert Upgrade for entire event' },
    { name: 'Platinum Maharaja', xp: 6000, desc: 'Dedicated Executive VIP Butler & Live Counter' },
  ];

  const progressPercent = Math.min(100, Math.round((loyalty.xp / loyalty.nextTierXp) * 100));

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#F7F3EF] border border-[#E5E1DA] rounded-[32px] max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-6 bg-[#2D3436] text-white flex items-center justify-between relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none">
            <Award className="w-64 h-64 text-[#E67E22]" />
          </div>
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-[#E67E22] text-white flex items-center justify-center shadow-lg font-black text-xl">
              XP
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-black">Inti Bhojanam Rewards</h2>
                <span className="text-xs bg-white/20 px-2.5 py-0.5 rounded-full font-bold uppercase">
                  {loyalty.tier}
                </span>
              </div>
              <p className="text-xs text-white/80 mt-0.5">Earn XP with every catered event & friend referral</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors relative z-10">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* Main XP Status Card */}
          <div className="bento-item !p-6 !bg-white relative overflow-hidden border-2 !border-[#E67E22]/30">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="label text-gray-500 font-bold block">Available Loyalty XP Balance</span>
                <div className="text-4xl lg:text-5xl font-black text-gray-900 mt-2 tracking-tight">
                  {loyalty.xp.toLocaleString()} <span className="text-xl font-bold text-[#E67E22]">XP</span>
                </div>
              </div>

              <button
                onClick={onRedeem}
                className="btn-pill-accent !py-3 !px-6 text-sm font-black flex items-center justify-center gap-2 shadow-lg hover:scale-105 transition-all w-full sm:w-auto"
              >
                <Gift className="w-4 h-4 animate-bounce" />
                <span>Claim {loyalty.availableDiscountPercent}% Off Voucher</span>
              </button>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100">
              <div className="flex justify-between text-xs font-bold text-gray-600 mb-2">
                <span>Current Tier Progress</span>
                <span className="text-[#E67E22]">{loyalty.nextTierXp - loyalty.xp} XP to Gold Epicure</span>
              </div>
              <div className="progress-bar !my-0">
                <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
              </div>
            </div>
          </div>

          {/* Referral Center Card */}
          <div className="bento-item !p-6 bg-gradient-to-br from-amber-50 to-orange-50 !border-amber-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="tag !mb-1 !bg-[#E67E22] !text-white">REFER & EARN 500 XP</span>
                <h3 className="text-lg font-black text-gray-900">Invite Event Organizers & Families</h3>
                <p className="text-xs text-gray-600 mt-0.5 max-w-md">
                  Share your exclusive Telugu caterer code. They get ₹1,000 off their first event, and you get 500 XP instantly!
                </p>
              </div>

              <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-amber-300 shadow-sm shrink-0">
                <span className="font-mono font-black text-base tracking-wider px-3 text-gray-800">
                  {loyalty.referralCode}
                </span>
                <button
                  onClick={copyCode}
                  className="btn-pill !py-2 !px-4 text-xs bg-[#E67E22] text-white hover:bg-[#D35400] transition-colors font-bold flex items-center gap-1.5"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Code'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Tiers Breakdown */}
          <div className="bento-item !p-6 !bg-white">
            <span className="label text-gray-500 font-bold block mb-4">Maharaja VIP Catering Tiers</span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {tiers.map((t, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-2xl border flex flex-col justify-between ${
                    t.current
                      ? 'bg-[#2D3436] text-white border-[#2D3436] shadow-md ring-2 ring-[#E67E22]'
                      : 'bg-[#F7F3EF] text-gray-800 border-[#E5E1DA]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-extrabold text-sm">{t.name}</h4>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      t.current ? 'bg-[#E67E22] text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {t.xp}+ XP
                    </span>
                  </div>
                  <p className={`text-xs ${t.current ? 'text-white/80' : 'text-gray-600'}`}>
                    {t.desc}
                  </p>
                  {t.current && (
                    <div className="text-[10px] text-[#E67E22] font-black uppercase tracking-wider mt-3 pt-2 border-t border-white/10">
                      ● YOUR CURRENT TIER
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
