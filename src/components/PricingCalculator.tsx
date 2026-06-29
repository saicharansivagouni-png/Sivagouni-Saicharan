import React, { useState } from 'react';
import { Calculator, Users, DollarSign, Check, Sparkles, ArrowRight, ShieldCheck, Gift } from 'lucide-react';

interface PricingCalculatorProps {
  onProceedBooking: (guestCount: number, estTotal: number) => void;
  availableLoyaltyDiscount: number;
}

export const PricingCalculator: React.FC<PricingCalculatorProps> = ({ onProceedBooking, availableLoyaltyDiscount }) => {
  const [guests, setGuests] = useState<number>(450);
  const [tierRate, setTierRate] = useState<number>(320); // default Festive Platter rate
  const [useLoyalty, setUseLoyalty] = useState<boolean>(true);

  const [addons, setAddons] = useState({
    welcomeDrinks: true, // +₹30
    pootharekuluLive: false, // +₹40
    vipButlers: false, // +₹8000 flat
  });

  const tiers = [
    { name: 'Smart Box & Tiffins', telugu: 'టిఫిన్ ప్యాక్', rate: 180, desc: 'Queue-free corporate boxes & tiffins' },
    { name: 'Vana Bhojanam Festive', telugu: 'పండుగ విందు', rate: 320, desc: 'Authentic Andhra banana leaf feast' },
    { name: 'Grand Nizam & Coastal Feast', telugu: 'రాయల్ దావత్', rate: 480, desc: 'Hyderabadi Biryani & Apollo Fish banquet' },
    { name: 'Maharaja VIP Unlimited', telugu: 'మహారాజా విందు', rate: 750, desc: 'Live counters, exotic desserts & VIP service' },
  ];

  const baseFoodCost = guests * tierRate;
  const drinksCost = addons.welcomeDrinks ? guests * 30 : 0;
  const sweetStationCost = addons.pootharekuluLive ? guests * 40 : 0;
  const butlerFlatCost = addons.vipButlers ? 8000 : 0;

  const subtotal = baseFoodCost + drinksCost + sweetStationCost + butlerFlatCost;
  const discountAmount = useLoyalty ? Math.round(subtotal * (availableLoyaltyDiscount / 100)) : 0;
  const discountedSubtotal = subtotal - discountAmount;
  const gst5Percent = Math.round(discountedSubtotal * 0.05);
  const grandTotal = discountedSubtotal + gst5Percent;

  return (
    <div className="bento-item !p-6 lg:!p-8 !bg-white max-w-5xl mx-auto col-span-full shadow-lg">
      
      <div className="flex items-center justify-between pb-6 border-b border-[#E5E1DA] mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#E67E22] text-white flex items-center justify-center shadow-md font-bold">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-gray-900">Inti Bhojanam Instant Budget Estimator</h2>
            <p className="text-xs text-gray-500 font-medium">Transparent per-plate breakdown • Scale capacity 10 to 1,500 guests</p>
          </div>
        </div>
        <span className="tag !mb-0 !bg-amber-100 !text-[#E67E22] hidden sm:inline-block">
          FSSAI & FARM FRESH CERTIFIED
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left / Center Inputs */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Guest Count Slider */}
          <div className="bento-item !p-5 bg-[#F7F3EF]">
            <div className="flex justify-between items-center mb-2">
              <span className="label text-gray-600 font-bold">1. Event Guest Capacity</span>
              <div className="stat !text-3xl text-gray-900 font-black tracking-tight">{guests.toLocaleString()} <span className="text-sm font-bold text-[#E67E22]">guests</span></div>
            </div>
            <input
              type="range"
              min={10}
              max={1500}
              step={10}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#E67E22]"
            />
            <div className="flex justify-between text-[11px] text-gray-500 font-bold mt-2">
              <span>Intimate (10)</span>
              <span>Mid Gathering (350)</span>
              <span>Grand Convention (1,500)</span>
            </div>
          </div>

          {/* Menu Tier Selection */}
          <div>
            <label className="label block text-gray-600 font-bold mb-3">2. Select Catering Package Standard</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {tiers.map(t => {
                const active = tierRate === t.rate;
                return (
                  <div
                    key={t.rate}
                    onClick={() => setTierRate(t.rate)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                      active
                        ? 'bg-white border-2 border-[#E67E22] shadow-md ring-2 ring-[#E67E22]/10'
                        : 'bg-white border-[#E5E1DA] hover:border-gray-400 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <strong className="text-sm font-extrabold text-gray-900">{t.name}</strong>
                        <span className="text-xs bg-amber-100 text-[#E67E22] px-2 py-0.5 rounded font-bold">₹{t.rate}/plate</span>
                      </div>
                      <div className="text-xs text-[#E67E22] font-semibold mt-0.5">{t.telugu}</div>
                      <p className="text-xs text-gray-500 mt-1">{t.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Optional Add-ons */}
          <div>
            <label className="label block text-gray-600 font-bold mb-3">3. Live Counters & Hospitality Upgrades</label>
            <div className="space-y-2.5">
              {[
                { id: 'welcomeDrinks', title: 'Panakam & Challa Majjiga Welcome Drinks Station', price: '+₹30 / plate', checked: addons.welcomeDrinks },
                { id: 'pootharekuluLive', title: 'Live Atreyapuram Pootharekulu Folding Station', price: '+₹40 / plate', checked: addons.pootharekuluLive },
                { id: 'vipButlers', title: 'Dedicated VIP Butler Team & Traditional Chariot Leaf Setup', price: '+₹8,000 flat', checked: addons.vipButlers },
              ].map(ao => (
                <label key={ao.id} className="flex items-center justify-between p-3.5 bg-[#F7F3EF] rounded-xl border border-[#E5E1DA] cursor-pointer hover:border-gray-400 transition-colors">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={ao.checked}
                      onChange={() => setAddons(prev => ({ ...prev, [ao.id]: !ao.checked }))}
                      className="w-4 h-4 accent-[#E67E22] rounded cursor-pointer"
                    />
                    <span className="text-xs font-bold text-gray-800">{ao.title}</span>
                  </div>
                  <span className="text-xs font-extrabold text-[#E67E22]">{ao.price}</span>
                </label>
              ))}
            </div>
          </div>

        </div>

        {/* Right Summary Invoice Card */}
        <div className="bento-item !p-6 !bg-[#2D3436] text-white flex flex-col justify-between shadow-xl">
          <div>
            <span className="label text-white/70 font-bold block mb-4">Estimated Quotation Breakdown</span>

            <div className="space-y-3 text-xs text-white/90 pb-4 border-b border-white/10">
              <div className="flex justify-between">
                <span>Base Catering ({guests} × ₹{tierRate})</span>
                <span className="font-bold">₹{baseFoodCost.toLocaleString()}</span>
              </div>
              {drinksCost > 0 && (
                <div className="flex justify-between">
                  <span>Welcome Drinks Station</span>
                  <span>₹{drinksCost.toLocaleString()}</span>
                </div>
              )}
              {sweetStationCost > 0 && (
                <div className="flex justify-between">
                  <span>Live Pootharekulu Station</span>
                  <span>₹{sweetStationCost.toLocaleString()}</span>
                </div>
              )}
              {butlerFlatCost > 0 && (
                <div className="flex justify-between">
                  <span>VIP Butler Logistics</span>
                  <span>₹{butlerFlatCost.toLocaleString()}</span>
                </div>
              )}
            </div>

            <div className="py-3 border-b border-white/10 space-y-2 text-xs">
              <div className="flex justify-between">
                <span>Gross Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>

              {availableLoyaltyDiscount > 0 && (
                <label className="flex items-center justify-between cursor-pointer bg-white/10 p-2 rounded-lg">
                  <div className="flex items-center gap-2 text-amber-300 font-bold">
                    <input
                      type="checkbox"
                      checked={useLoyalty}
                      onChange={(e) => setUseLoyalty(e.target.checked)}
                      className="accent-[#E67E22]"
                    />
                    <span>Rewards Voucher ({availableLoyaltyDiscount}% off)</span>
                  </div>
                  <span className="text-green-400 font-bold">-₹{discountAmount.toLocaleString()}</span>
                </label>
              )}

              <div className="flex justify-between text-white/70">
                <span>GST (5% Food Catering Tax)</span>
                <span>+₹{gst5Percent.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <span className="label block text-white/60 mb-1">Est. Grand Order Total</span>
            <div className="text-4xl font-black text-[#E67E22] tracking-tight">
              ₹{grandTotal.toLocaleString()}
            </div>
            <p className="text-[10px] text-white/60 mb-6 mt-1">
              Inclusive of all kitchen transport, biodegradable cutlery & service taxes.
            </p>

            <button
              onClick={() => onProceedBooking(guests, grandTotal)}
              className="w-full py-4 rounded-full bg-[#E67E22] hover:bg-[#D35400] text-white font-black text-sm shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-105"
            >
              <span>Lock This Estimate & Book</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
