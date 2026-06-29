import React, { useState, useEffect } from 'react';
import { Sparkles, Users, Award, Truck, ChevronRight, CheckCircle2, ShieldCheck, PhoneCall, ArrowRight, History, Repeat, Calendar, Utensils } from 'lucide-react';
import { PlatterRecommendation, OrderStatus, LoyaltyAccount } from '../types';

interface BentoGridDashboardProps {
  featuredPlatter: PlatterRecommendation;
  activeOrder: OrderStatus;
  loyalty: LoyaltyAccount;
  guestCount: number;
  setGuestCount: (count: number) => void;
  onSelectPlatter: (platter: PlatterRecommendation) => void;
  onOpenCategory: (category: string) => void;
  onOpenTracking: () => void;
  onOpenLoyalty: () => void;
  onOpenBooking: () => void;
  onOpenAiPlanner: () => void;
  initialTab?: 'overview' | 'history';
  onTabSwitch?: (tab: 'overview' | 'history') => void;
}

export const BentoGridDashboard: React.FC<BentoGridDashboardProps> = ({
  featuredPlatter,
  activeOrder,
  loyalty,
  guestCount,
  setGuestCount,
  onSelectPlatter,
  onOpenCategory,
  onOpenTracking,
  onOpenLoyalty,
  onOpenBooking,
  onOpenAiPlanner,
  initialTab = 'overview',
  onTabSwitch
}) => {
  const [dashboardTab, setDashboardTab] = useState<'overview' | 'history'>(initialTab);

  useEffect(() => {
    if (initialTab) {
      setDashboardTab(initialTab);
    }
  }, [initialTab]);

  const handleTabChange = (tab: 'overview' | 'history') => {
    setDashboardTab(tab);
    onTabSwitch?.(tab);
  };

  const maxGuests = 1500;
  const progressPercent = Math.min(100, Math.round((guestCount / maxGuests) * 100));

  const loyaltyProgress = Math.min(100, Math.round((loyalty.xp / loyalty.nextTierXp) * 100));
  const pointsRemaining = Math.max(0, loyalty.nextTierXp - loyalty.xp);

  const pastOrders = [
    {
      id: 'ORD-8821',
      eventTitle: 'Kavya & Karthik Engagement Feast',
      date: '14 May 2026',
      guestCount: '350 Guests',
      amount: '₹1,11,650',
      pricePerPlate: 319,
      status: 'Delivered & Verified',
      teluguTitle: 'గోదావరి విందు',
      description: 'Authentic Godavari celebration feast with rich traditional Andhra sweets, tangy curries & aromatic rice preparations.',
      items: ['Panasa Pottu Koora', 'Gutti Vankaya Kura', 'Aratikaya Bajji', 'Bobbatlu', 'Pulihora', 'Daddojanam', 'Avakaya']
    },
    {
      id: 'ORD-7642',
      eventTitle: 'Satyanarayana Swamy Vratham Catering',
      date: '02 April 2026',
      guestCount: '120 Guests',
      amount: '₹38,400',
      pricePerPlate: 320,
      status: 'Delivered',
      teluguTitle: 'సాంప్రదాయ విందు',
      description: 'Pure vegetarian traditional Brahmin feast prepared with ghee, fresh coconut & temple-style seasoning.',
      items: ['Chakkera Pongali', 'Daddojanam', 'Kobbari Annam', 'Poornalu', 'Mudda Pappu & Ghee', 'Mamidikaya Pulihora']
    },
    {
      id: 'ORD-6510',
      eventTitle: 'Tech Mahindra Housewarming Lunch',
      date: '18 January 2026',
      guestCount: '250 Guests',
      amount: '₹79,750',
      pricePerPlate: 319,
      status: 'Delivered',
      teluguTitle: 'రాయలసీమ విందు',
      description: 'Fiery & flavorful Rayalaseema delicacies crafted for corporate gatherings and housewarming celebrations.',
      items: ['Ragi Sangati', 'Alasanda Vada', 'Mirchi Bajji', 'Junnu', 'Tomato Pappu', 'Ghee Jalebi']
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      
      {/* Top Tab Switcher inside BentoGridDashboard */}
      <div className="lg:col-span-4 flex items-center justify-between bg-white border border-[#E5E1DA] rounded-[24px] p-2.5 shadow-sm">
        <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-2xl w-full sm:w-auto">
          <button
            onClick={() => handleTabChange('overview')}
            className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 ${
              dashboardTab === 'overview' ? 'bg-[#E67E22] text-white shadow-md' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Utensils className="w-4 h-4" />
            <span>Live Feast Overview</span>
          </button>
          <button
            onClick={() => handleTabChange('history')}
            className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 ${
              dashboardTab === 'history' ? 'bg-[#E67E22] text-white shadow-md' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Order History (3)</span>
          </button>
        </div>

        <div className="hidden md:flex items-center gap-3 text-xs text-gray-500 font-semibold pr-3">
          <span>{dashboardTab === 'history' ? '🔄 Quick 1-click menu reordering active' : '⚡ AI Platter Customizer Ready'}</span>
          <span className="text-[#E67E22] font-bold">• 100% On-time Guarantee</span>
        </div>
      </div>

      {dashboardTab === 'history' ? (
        /* ORDER HISTORY TAB CONTENT */
        <div className="lg:col-span-4 space-y-4 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 bg-amber-50/80 rounded-[24px] border border-amber-200/60">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#E67E22] text-white flex items-center justify-center shrink-0 font-bold text-xl shadow-md">
                📜
              </div>
              <div>
                <h3 className="text-base font-black text-gray-900">Previous Catering Orders</h3>
                <p className="text-xs text-gray-600 font-medium mt-0.5">Select any past order below to instantly reload the exact menu items and customize for your next celebration.</p>
              </div>
            </div>
            <span className="text-xs font-mono font-bold bg-white text-[#E67E22] px-3.5 py-2 rounded-xl border border-amber-200 shadow-sm self-start sm:self-auto">
              Host Account: Active
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {pastOrders.map((ord) => (
              <div
                key={ord.id}
                className="bento-item !bg-white !border-[#E5E1DA] flex flex-col justify-between hover:border-[#E67E22]/50 hover:shadow-lg transition-all min-h-[300px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-gray-100 text-gray-700">{ord.id}</span>
                    <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-emerald-200/60">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{ord.status}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-500 font-semibold mb-1">
                    <Calendar className="w-3.5 h-3.5 text-[#E67E22]" />
                    <span>{ord.date}</span>
                    <span>•</span>
                    <span>{ord.guestCount}</span>
                  </div>

                  <h4 className="text-lg font-black text-gray-900 tracking-tight leading-snug mb-1">
                    {ord.eventTitle}
                  </h4>
                  <div className="text-xs font-bold text-[#E67E22] mb-2">{ord.teluguTitle} • ₹{ord.pricePerPlate}/plate</div>

                  <p className="text-xs text-gray-600 leading-relaxed mb-3 font-medium">
                    {ord.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {ord.items.slice(0, 4).map((item, idx) => (
                      <span key={idx} className="text-[10px] font-semibold bg-amber-50 text-amber-900 border border-amber-200/60 px-2 py-0.5 rounded-md">
                        {item}
                      </span>
                    ))}
                    {ord.items.length > 4 && (
                      <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-md">
                        +{ord.items.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between mt-auto">
                  <div>
                    <span className="text-[10px] text-gray-400 block font-semibold uppercase tracking-wider">Total Paid</span>
                    <span className="text-base font-black text-gray-900">{ord.amount}</span>
                  </div>

                  <button
                    onClick={() => onSelectPlatter({
                      id: 'reorder-' + ord.id,
                      title: ord.eventTitle.replace(' Feast', '').replace(' Catering', '') + ' Platter',
                      teluguTitle: ord.teluguTitle,
                      pricePerPlate: ord.pricePerPlate,
                      targetGuests: ord.guestCount,
                      description: ord.description,
                      items: ord.items
                    })}
                    className="px-4 py-2.5 bg-[#E67E22] hover:bg-[#D35400] text-white rounded-xl text-xs font-black transition-all shadow hover:shadow-md active:scale-95 flex items-center gap-1.5"
                  >
                    <Repeat className="w-3.5 h-3.5" />
                    <span>Re-order Menu</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* 1. REQUIRED MENUS & QUICK CATEGORIES (FIRST REQUIREMENT) */}
      <div className="bento-item !bg-white !border-[#E5E1DA] lg:col-span-2 lg:row-span-2 flex flex-col justify-between min-h-[240px]">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="label text-gray-500 font-bold">Required Menus & Delicacies</span>
            <span className="text-xs bg-amber-100 text-[#E67E22] px-2.5 py-0.5 rounded-full font-bold">
              Traditional Telugu Feast
            </span>
          </div>

          <div className="category-grid !mt-2">
            {[
              { id: 'Breakfast', title: 'Breakfast', subtitle: 'Tiffins & Coffee', telugu: 'టిఫిన్స్', price: '₹50+' },
              { id: 'Main Course', title: 'Lunch', subtitle: 'Traditional Meals', telugu: 'భోజనం', price: '₹90+' },
              { id: 'Starters', title: 'Snack Box', subtitle: 'Evening Refresh', telugu: 'స్నాక్స్', price: '₹80+' },
              { id: 'Desserts', title: 'Desserts', subtitle: 'Local Sweets', telugu: 'మిఠాయిలు', price: '₹75+' },
            ].map((cat) => (
              <div
                key={cat.id}
                onClick={() => onOpenCategory(cat.id)}
                className="category-item group flex items-center justify-between p-3"
              >
                <div className="text-left">
                  <div className="flex items-center gap-1.5">
                    <strong className="text-gray-900 text-sm group-hover:text-[#E67E22] transition-colors">
                      {cat.title}
                    </strong>
                    <span className="text-[10px] bg-amber-100/80 text-[#E67E22] px-1.5 py-0.5 rounded font-bold">
                      {cat.telugu}
                    </span>
                  </div>
                  <small className="text-gray-500 text-xs block mt-0.5">{cat.subtitle} ({cat.price})</small>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#E67E22] group-hover:translate-x-1 transition-all" />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs text-gray-500 font-semibold">Over 20+ authentic Andhra & Telangana dishes available</span>
          <button
            onClick={() => onOpenCategory('All')}
            className="text-xs font-black text-[#E67E22] hover:underline flex items-center gap-1"
          >
            <span>Explore Full Menu</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2. Current Order Tracking Card */}
      <div
        onClick={onOpenTracking}
        className="bento-item !bg-white !border-[#E5E1DA] lg:col-span-2 lg:row-span-2 cursor-pointer hover:border-[#E67E22]/50 transition-all flex flex-col justify-between min-h-[240px]"
      >
        <div>
          <div className="flex items-center justify-between">
            <span className="label text-gray-500 font-bold">Live Order Tracking ({activeOrder.id})</span>
            <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
              {activeOrder.deliveryTime}
            </span>
          </div>

          <div className="flex items-center gap-3 mt-4">
            <div className="relative flex items-center justify-center">
              <div className="w-4 h-4 bg-[#2ECC71] rounded-full" />
              <div className="absolute w-4 h-4 bg-[#2ECC71] rounded-full animate-ping opacity-75" />
            </div>
            <div>
              <div className="text-lg font-bold text-gray-900 leading-tight">
                {activeOrder.statusText}
              </div>
              <div className="text-xs text-gray-500 font-medium">
                {activeOrder.chefName}
              </div>
            </div>
          </div>
        </div>

        {/* Step dots */}
        <div className="my-3 py-2 border-y border-gray-100">
          <div className="flex items-center justify-between relative px-2">
            {[
              { s: 1, label: 'Confirmed' },
              { s: 2, label: 'Sourcing' },
              { s: 3, label: 'Cooking' },
              { s: 4, label: 'Quality' },
              { s: 5, label: 'Dispatched' },
            ].map((step) => {
              const isDone = activeOrder.statusStep >= step.s;
              const isCurrent = activeOrder.statusStep === step.s;
              return (
                <div key={step.s} className="flex flex-col items-center z-10">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      isCurrent
                        ? 'bg-[#E67E22] text-white ring-4 ring-[#E67E22]/20 scale-110'
                        : isDone
                        ? 'bg-[#2ECC71] text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {isDone && !isCurrent ? '✓' : step.s}
                  </div>
                  <span className={`text-[9px] sm:text-[10px] mt-1 font-bold ${isCurrent ? 'text-[#E67E22]' : 'text-gray-500'} scale-90 sm:scale-100 origin-top truncate max-w-[48px] sm:max-w-none`}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-gray-600">
          <div className="flex items-center gap-1.5 truncate max-w-[75%] font-medium">
            <Truck className="w-3.5 h-3.5 text-[#E67E22] shrink-0" />
            <span className="truncate">Delivery expected for {activeOrder.eventTitle}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[#2ECC71] font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Live Feed</span>
          </div>
        </div>
      </div>

      {/* 3. Guest Selector Card */}
      <div className="bento-item !bg-white !border-[#E5E1DA] lg:col-span-1 lg:row-span-2 flex flex-col justify-between min-h-[200px]">
        <div>
          <div className="flex items-center justify-between">
            <span className="label text-gray-500 font-bold">Guest Count</span>
            <Users className="w-4 h-4 text-[#E67E22]" />
          </div>
          <div className="stat text-gray-900 mt-2 font-black tracking-tight">
            {guestCount.toLocaleString()}
          </div>
        </div>

        <div className="my-4">
          <div className="flex justify-between text-xs text-gray-500 font-semibold mb-1.5">
            <span>10</span>
            <span>Capacity Scale</span>
            <span>1,500</span>
          </div>
          <input
            type="range"
            min={10}
            max={maxGuests}
            step={10}
            value={guestCount}
            onChange={(e) => setGuestCount(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#E67E22]"
          />
          <div className="progress-bar !mt-2">
            <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>

        <div className="text-xs text-gray-600 font-medium flex items-center justify-between">
          <span>Scale up to 1,500 guests</span>
          <span className="text-[#E67E22] font-bold">Est: ₹{(guestCount * featuredPlatter.pricePerPlate).toLocaleString()}</span>
        </div>
      </div>

      {/* 4. Loyalty Program Card (Dark #2D3436) */}
      <div
        onClick={onOpenLoyalty}
        className="bento-item loyalty-card lg:col-span-1 lg:row-span-2 cursor-pointer hover:!bg-[#353D40] transition-colors flex flex-col justify-between min-h-[200px] relative overflow-hidden group"
      >
        <div className="absolute right-3 top-3 opacity-10 group-hover:opacity-20 transition-opacity">
          <Award className="w-24 h-24 text-[#E67E22]" />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <span className="label text-white/70 font-bold">Loyalty Program</span>
            <span className="text-xs bg-[#E67E22] text-white font-bold px-2.5 py-0.5 rounded-full">
              {loyalty.tier}
            </span>
          </div>
          <div className="stat text-white text-3xl lg:text-4xl font-extrabold mt-3">
            {loyalty.xp.toLocaleString()} XP
          </div>
        </div>

        <div className="my-3">
          <div className="progress-bar-dark">
            <div className="progress-fill" style={{ width: `${loyaltyProgress}%` }} />
          </div>
        </div>

        <div className="text-xs lg:text-sm text-white/80 leading-snug flex items-center justify-between">
          <span>{pointsRemaining} XP to {loyalty.availableDiscountPercent}% discount reward.</span>
          <ChevronRight className="w-4 h-4 text-[#E67E22] shrink-0 ml-1 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      {/* 5. AI Hero Card (ADVERTISEMENT SECTION - PLACED AT THE LAST REQUIREMENT) */}
      <div className="bento-item ai-hero lg:col-span-2 lg:row-span-2 min-h-[260px] flex flex-col justify-between relative overflow-hidden group">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />
        
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="tag !mb-0 flex items-center gap-1.5 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>FEATURED ADVERTISEMENT</span>
            </span>
            <span className="text-xs font-bold bg-black/20 px-3 py-1 rounded-full text-white/90">
              ₹{featuredPlatter.pricePerPlate}/plate
            </span>
          </div>

          <div className="mt-4 lg:mt-6">
            <div className="text-xs text-white/80 font-semibold mb-1 uppercase tracking-wider">
              {featuredPlatter.teluguTitle} • Special Platter Offer
            </div>
            <h3 className="text-2xl lg:text-3xl font-extrabold tracking-tight leading-tight text-white mb-2">
              {featuredPlatter.title}
            </h3>
            <p className="text-white/90 text-xs lg:text-sm leading-relaxed max-w-xl mb-4 line-clamp-2">
              {featuredPlatter.description} Includes authentic Andhra delicacies like {featuredPlatter.items.slice(0, 3).join(', ')}.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-auto pt-2 z-10">
          <button
            onClick={() => onSelectPlatter(featuredPlatter)}
            className="btn-pill !py-2.5 !px-5 text-xs hover:scale-105 active:scale-95 transition-all shadow-lg font-bold"
          >
            Customize This Promo Menu
          </button>
          <button
            onClick={onOpenAiPlanner}
            className="px-4 py-2.5 rounded-full bg-white/20 hover:bg-white/30 text-white font-bold text-xs transition-all backdrop-blur-sm flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Platter Generator</span>
          </button>
        </div>
      </div>

      {/* 6. CTA Panel Card (PROMOTIONAL ADVERTISEMENT BANNER - VERY BOTTOM) */}
      <div
        onClick={onOpenBooking}
        className="bento-item cta-panel lg:col-span-4 min-h-[90px] shadow-md hover:shadow-xl transition-all rounded-[24px] overflow-hidden relative group"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#FF9933] via-[#E67E22] to-[#D35400] opacity-90 group-hover:opacity-100 transition-opacity" />
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between w-full max-w-4xl px-4 gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white shrink-0 shadow-inner animate-bounce">
              🎉
            </div>
            <div>
              <div className="text-xl lg:text-2xl font-black tracking-tight text-white uppercase drop-shadow">
                START PLANNING YOUR CATERING EVENT &rarr;
              </div>
              <div className="text-white/90 text-xs font-medium">
                Book early for festive dates • Farm fresh ingredients • 100% On-time delivery guarantee
              </div>
            </div>
          </div>
          <button className="bg-white text-[#1A1A1A] hover:bg-gray-100 font-extrabold px-6 py-3 rounded-full text-sm transition-all shadow-lg flex items-center gap-2 shrink-0 group-hover:scale-105">
            <span>Book Event Now</span>
            <ArrowRight className="w-4 h-4 text-[#E67E22]" />
          </button>
        </div>
      </div>
        </>
      )}
    </div>
  );
};
