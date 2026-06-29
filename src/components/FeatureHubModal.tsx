import React from 'react';
import { 
  Zap, Crown, Utensils, Sparkles, ChefHat, Award, 
  Calculator, Truck, QrCode, History, ShieldCheck, X, Compass, CheckCircle2
} from 'lucide-react';
import { OrderStatus, LoyaltyAccount } from '../types';

interface FeatureHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  loyalty: LoyaltyAccount;
  activeOrder: OrderStatus;
  guestCount: number;
  onOpenPayment?: () => void;
}

export const FeatureHubModal: React.FC<FeatureHubModalProps> = ({
  isOpen,
  onClose,
  activeTab,
  setActiveTab,
  loyalty,
  activeOrder,
  guestCount,
  onOpenPayment
}) => {
  if (!isOpen) return null;

  const features = [
    {
      id: 'aetheria',
      label: 'Aetheria Sandbox',
      desc: 'Interactive audio-visual particle synth engine',
      icon: Zap,
      color: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
      tag: 'Creative Live Art',
      badge: '✨ ONLINE'
    },
    {
      id: 'dashboard',
      label: 'Live Feast Dashboard',
      desc: 'Catering package selection & traditional categories',
      icon: Utensils,
      color: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
      tag: 'Event Hub',
      badge: `${guestCount} Guests`
    },
    {
      id: 'vip-studio',
      label: 'VIP Gastronomy',
      desc: 'Sensory-calibrated royal thali bespoke curation',
      icon: Crown,
      color: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
      tag: 'Exclusive Atelier',
      badge: '👑 ROYAL TIER'
    },
    {
      id: 'ai-planner',
      label: 'AI Platter Planner',
      desc: 'Prompt-based custom feast builder with Gemini recommendations',
      icon: Sparkles,
      color: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      tag: 'AI Assistant',
      badge: '🤖 READY'
    },
    {
      id: 'custom-menu',
      label: 'Custom Menus',
      desc: 'Configure individual items, starters, & Telugu sweets',
      icon: ChefHat,
      color: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
      tag: 'Live Builder',
      badge: '🥘 20+ DISHES'
    },
    {
      id: 'loyalty',
      label: 'Rewards & Benefits',
      desc: 'Earn loyalty points (XP) and unlock exclusive menu discount coupons',
      icon: Award,
      color: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
      tag: 'Rewards Program',
      badge: `${loyalty.xp} XP • ${loyalty.tier}`
    },
    {
      id: 'pricing',
      label: 'Pricing Calculator',
      desc: 'Transparent budget estimator with guest sliders & live stations',
      icon: Calculator,
      color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
      tag: 'Financial Utility',
      badge: '🧮 GST ESTIMATOR'
    },
    {
      id: 'tracking',
      label: 'Live Delivery Status',
      desc: 'Real-time kitchen-to-venue dispatch driver progress logs',
      icon: Truck,
      color: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
      tag: 'Logistics',
      badge: `Stage: ${activeOrder.statusStep}/5`
    },
    {
      id: 'payment-sector',
      label: 'Payment & QR Code',
      desc: 'Check settlement statuses & scan event entry check-in codes',
      icon: QrCode,
      color: 'bg-pink-500/10 text-pink-500 border-pink-500/20',
      tag: 'Transactions',
      badge: '💳 SECURE'
    },
    {
      id: 'order-history',
      label: 'Order History',
      desc: 'Review past banquets and instantly trigger a 1-click reorder',
      icon: History,
      color: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
      tag: 'Archives',
      badge: '🔄 RE-ORDER'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-[#F7F3EF] border border-[#E5E1DA] rounded-[32px] max-w-4xl w-full max-h-[94vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        
        {/* Header */}
        <div className="p-5 bg-white border-b border-[#E5E1DA] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF9933] to-[#E67E22] text-white flex items-center justify-center shadow">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-gray-900 tracking-tight">CATERING FEATURES DIRECTORY</h2>
              <p className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">ఇంటి భోజనం • Inti Bhojanam Hub</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-colors border border-gray-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border border-amber-200/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-black text-[#E67E22] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> All-in-One Mobile Experience
              </h3>
              <p className="text-xs text-gray-600 font-medium mt-0.5">
                Click on any specialized module below to instantly launch its dedicated full-screen interface.
              </p>
            </div>
            <span className="text-[10px] font-mono font-bold bg-white text-[#E67E22] px-2.5 py-1 rounded-xl border border-amber-200 shadow-sm">
              Catering Engine Ready
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {features.map((feat) => {
              const Icon = feat.icon;
              const isActive = activeTab === feat.id;
              return (
                <button
                  key={feat.id}
                  onClick={() => {
                    if (feat.id === 'payment-sector' && onOpenPayment) {
                      onOpenPayment();
                    } else {
                      setActiveTab(feat.id);
                    }
                    onClose();
                  }}
                  className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex gap-3 items-start group relative hover:shadow-md ${
                    isActive
                      ? 'bg-white border-2 border-[#E67E22] shadow ring-2 ring-[#E67E22]/10'
                      : 'bg-white border-[#E5E1DA] hover:border-gray-300'
                  }`}
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${feat.color} group-hover:scale-105 transition-transform`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 min-w-0 pr-12">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h4 className="text-sm font-extrabold text-gray-900 group-hover:text-[#E67E22] transition-colors truncate">
                        {feat.label}
                      </h4>
                      <span className="text-[9px] font-mono font-bold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
                        {feat.tag}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 font-medium leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                  
                  <span className="absolute top-4 right-4 text-[9px] font-mono font-bold bg-[#E5E1DA]/40 text-gray-700 px-2 py-0.5 rounded">
                    {feat.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-[#E5E1DA] text-center text-[10px] text-gray-400 font-semibold shrink-0">
          INTI BHOJANAM • DESIGNED FOR THE PERFECT CELEBRATION BANQUET • FSSAI CERTIFIED
        </div>
      </div>
    </div>
  );
};
