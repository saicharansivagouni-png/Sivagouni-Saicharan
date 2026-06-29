import React, { useState } from 'react';
import { Crown, Sparkles, Flame, Droplets, Wind, Award, ChevronRight, CheckCircle2, RefreshCw, QrCode, ShieldCheck, Heart, ChefHat, Sliders, Utensils, Star, Share2 } from 'lucide-react';
import { PlatterRecommendation } from '../types';

interface VipTastingStudioProps {
  onSelectPlatter: (platter: PlatterRecommendation) => void;
  onClose?: () => void;
}

interface HeritageDish {
  id: string;
  name: string;
  teluguName: string;
  origin: string;
  category: 'Royal Main' | 'Heritage Sweet' | 'Spiced Starter' | 'Sacred Accompaniment';
  aroma: number;
  spice: number;
  richness: number;
  pricePerPlate: number;
  description: string;
  pairing: string;
}

const HERITAGE_COLLECTION: HeritageDish[] = [
  {
    id: 'dish-1',
    name: 'Godavari Royyala Iguru',
    teluguName: 'గోదావరి రొయ్యల ఇగురు',
    origin: 'Rajahmundry Royal Kitchens',
    category: 'Royal Main',
    aroma: 92,
    spice: 88,
    richness: 85,
    pricePerPlate: 320,
    description: 'Slow-simmered river prawns in a rich roasted poppy seed and Guntur red chilli reduction.',
    pairing: 'Steamed Sona Masoori & Ghee'
  },
  {
    id: 'dish-2',
    name: 'Hyderabadi Zafrani Dum Biryani',
    teluguName: 'జఫ్రానీ దమ్ బిర్యానీ',
    origin: 'Nizami Banquet Courts',
    category: 'Royal Main',
    aroma: 98,
    spice: 75,
    richness: 90,
    pricePerPlate: 380,
    description: 'Fragrant aged basmati layered with tender saffron-marinated mutton, sealed with whole wheat dough.',
    pairing: 'Mirchi Ka Salan & Burani Raita'
  },
  {
    id: 'dish-3',
    name: 'Traditional Bellam Poornalu',
    teluguName: 'బెల్లం పూర్ణాలు',
    origin: 'Coastal Andhra Wedding Traditions',
    category: 'Heritage Sweet',
    aroma: 85,
    spice: 10,
    richness: 95,
    pricePerPlate: 140,
    description: 'Golden crispy urad dal spheres stuffed with sweet chana dal, jaggery, and crushed green cardamom.',
    pairing: 'Hot Melted Farm Ghee'
  },
  {
    id: 'dish-4',
    name: 'Guntur Gongura Mamsam',
    teluguName: 'గోంగూర మాంసం',
    origin: 'Guntur Zamindari Estates',
    category: 'Royal Main',
    aroma: 90,
    spice: 95,
    richness: 88,
    pricePerPlate: 350,
    description: 'Tender lamb cooked with tangy sorrel leaves (Gongura) and traditional stone-ground spices.',
    pairing: 'Jowar Roti or Bagara Annam'
  },
  {
    id: 'dish-5',
    name: 'Panasa Puttu Koora',
    teluguName: 'పనస పొట్టు కూర',
    origin: 'Konaseema Agraharam Delicacy',
    category: 'Spiced Starter',
    aroma: 80,
    spice: 70,
    richness: 75,
    pricePerPlate: 220,
    description: 'Finely shredded raw jackfruit sautéed with mustard paste, curry leaves, and fresh grated coconut.',
    pairing: 'Avakaya Mango Pickle'
  },
  {
    id: 'dish-6',
    name: 'Royal Kakinada Kaja',
    teluguName: 'కాకినాడ కాజా',
    origin: 'Kakinada Heritage Guilds',
    category: 'Heritage Sweet',
    aroma: 88,
    spice: 5,
    richness: 98,
    pricePerPlate: 160,
    description: 'Flaky layered pastry tubes soaked in rich sugar syrup crystallized with pure rose water.',
    pairing: 'Chilled Saffron Rabdi'
  }
];

export const VipTastingStudio: React.FC<VipTastingStudioProps> = ({ onSelectPlatter, onClose }) => {
  // Interactive Atelier Dials
  const [aromaPreference, setAromaPreference] = useState<number>(85);
  const [spicePreference, setSpicePreference] = useState<number>(70);
  const [richnessPreference, setRichnessPreference] = useState<number>(80);
  const [presentationStyle, setPresentationStyle] = useState<'gold_leaf' | 'silver_platter' | 'banana_leaf'>('gold_leaf');

  // Selected Platter Curation
  const [selectedDishes, setSelectedDishes] = useState<string[]>(['dish-2', 'dish-3', 'dish-4']);
  const [guestTier, setGuestTier] = useState<number>(500);
  const [passEngraved, setPassEngraved] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'atelier' | 'sommelier' | 'pass'>('atelier');

  // Toggle Dish Selection
  const toggleDish = (id: string) => {
    setSelectedDishes(prev => 
      prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
    );
  };

  const currentDishes = HERITAGE_COLLECTION.filter(d => selectedDishes.includes(d.id));
  
  // Calculate Harmony Metrics
  const avgAroma = currentDishes.length ? Math.round(currentDishes.reduce((a, b) => a + b.aroma, 0) / currentDishes.length) : 0;
  const avgSpice = currentDishes.length ? Math.round(currentDishes.reduce((a, b) => a + b.spice, 0) / currentDishes.length) : 0;
  const avgRichness = currentDishes.length ? Math.round(currentDishes.reduce((a, b) => a + b.richness, 0) / currentDishes.length) : 0;
  const basePrice = currentDishes.reduce((a, b) => a + b.pricePerPlate, 0);
  
  const presentationMultiplier = presentationStyle === 'gold_leaf' ? 1.25 : presentationStyle === 'silver_platter' ? 1.15 : 1.05;
  const finalPricePerPlate = Math.round((basePrice || 450) * presentationMultiplier);

  // Harmony score out of 100 based on preferences match
  const harmonyScore = Math.min(99.8, Math.max(88.2, (
    100 - (Math.abs(avgAroma - aromaPreference) * 0.2 + Math.abs(avgSpice - spicePreference) * 0.2 + Math.abs(avgRichness - richnessPreference) * 0.2)
  ))).toFixed(1);

  const handleCurateBespokePlatter = () => {
    const bespokePlatter: PlatterRecommendation = {
      id: `bespoke-royal-${Date.now()}`,
      title: '👑 Bespoke Royal Heritage Platter',
      teluguTitle: 'మహారాజా రాయల్ విందు',
      pricePerPlate: finalPricePerPlate,
      targetGuests: `${guestTier}+ Aristocratic Guests`,
      dietary: 'Pure Veg',
      description: `Bespoke culinary curation with a ${harmonyScore}% Sensory Harmony rating. Presented in ${presentationStyle.replace('_', ' ').toUpperCase()} style.`,
      items: currentDishes.map(d => `${d.name} (${d.teluguName})`),
      aiReasoning: 'Calibrated specifically by Executive Sensory Atelier engine.'
    };
    onSelectPlatter(bespokePlatter);
  };

  return (
    <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#12100E] via-[#1A1614] to-[#0D0B0A] text-white border-2 border-[#D4AF37]/50 shadow-2xl p-6 sm:p-10 animate-fadeIn">
      {/* Ambient Gold Radial Glow Background */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#E67E22]/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header Bar */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFD700] via-[#D4AF37] to-[#B8860B] flex items-center justify-center text-black shadow-lg shadow-amber-500/20 shrink-0">
            <Crown className="w-8 h-8 fill-black animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-full bg-[#D4AF37]/20 text-[#FFD700] border border-[#D4AF37]/40 font-bold">
                Bespeaking UI Mode • VIP Atelier
              </span>
              <span className="text-xs text-amber-400 font-serif italic">Executive Chef's Studio</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black font-serif tracking-tight mt-1 bg-gradient-to-r from-white via-amber-100 to-amber-300 bg-clip-text text-transparent">
              Royal Gastronomy Studio
            </h1>
          </div>
        </div>

        {/* View Mode Navigation Pills */}
        <div className="flex items-center gap-1 bg-white/[0.05] p-1 rounded-2xl border border-white/10 backdrop-blur-md self-stretch sm:self-start lg:self-auto overflow-x-auto scrollbar-none shrink-0 max-w-full">
          {[
            { id: 'atelier', label: '1. Sensory Atelier', icon: Sliders },
            { id: 'sommelier', label: '2. Curation Deck', icon: Utensils },
            { id: 'pass', label: '3. Engrave VIP Pass', icon: Award },
          ].map((mode) => {
            const Icon = mode.icon;
            const isCurr = activeTab === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => setActiveTab(mode.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  isCurr
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black shadow-lg shadow-amber-500/30'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Studio Workspace */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        
        {/* LEFT COLUMN: THE ATELIER OR CURATION VIEW (8 COLS) */}
        <div className="lg:col-span-8 space-y-6">
          {activeTab === 'atelier' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl">
                <h3 className="text-lg font-bold text-amber-200 flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-[#FFD700]" />
                  <span>Sensory Balance Calibration</span>
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Adjust our proprietary culinary dials below. Our AI sensory engine recalculates flavor balance and aromatic intensity to match aristocratic Telugu banquet standards.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                  {/* Dial 1: Aroma Profile */}
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-amber-300 flex items-center gap-1.5">
                        <Wind className="w-4 h-4 text-amber-400" /> Aroma Curve
                      </span>
                      <span className="font-mono text-[#FFD700]">{aromaPreference}%</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="100"
                      value={aromaPreference}
                      onChange={(e) => setAromaPreference(Number(e.target.value))}
                      className="w-full accent-[#D4AF37] cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                      <span>Subtle Rose</span>
                      <span>Intense Saffron</span>
                    </div>
                  </div>

                  {/* Dial 2: Spice Heat */}
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-orange-300 flex items-center gap-1.5">
                        <Flame className="w-4 h-4 text-orange-500" /> Guntur Heat
                      </span>
                      <span className="font-mono text-orange-400">{spicePreference}%</span>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="100"
                      value={spicePreference}
                      onChange={(e) => setSpicePreference(Number(e.target.value))}
                      className="w-full accent-orange-500 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                      <span>Mild Royal</span>
                      <span>Fiery Andhra</span>
                    </div>
                  </div>

                  {/* Dial 3: Richness */}
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-yellow-200 flex items-center gap-1.5">
                        <Droplets className="w-4 h-4 text-yellow-400" /> Farm Ghee
                      </span>
                      <span className="font-mono text-yellow-300">{richnessPreference}%</span>
                    </div>
                    <input
                      type="range"
                      min="40"
                      max="100"
                      value={richnessPreference}
                      onChange={(e) => setRichnessPreference(Number(e.target.value))}
                      className="w-full accent-yellow-400 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                      <span>Light Tiffin</span>
                      <span>Decadent Feast</span>
                    </div>
                  </div>
                </div>

                {/* Presentation Style Selector */}
                <div className="mt-8 pt-6 border-t border-white/10">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-3">
                    Bespoke Presentation Tier
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'gold_leaf', title: '👑 24K Gold Foil Platter', desc: 'Hand-engraved silver vessels with edible gold leaf', tag: '+25% Premium' },
                      { id: 'silver_platter', title: '🥈 Aristocratic Silverware', desc: 'Classic Nizami silver thali presentation', tag: '+15% Premium' },
                      { id: 'banana_leaf', title: '🌿 Sacred Banana Leaf', desc: 'Authentic temple-style traditional banquet', tag: 'Heritage Standard' }
                    ].map((st) => (
                      <div
                        key={st.id}
                        onClick={() => setPresentationStyle(st.id as any)}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                          presentationStyle === st.id
                            ? 'bg-[#D4AF37]/15 border-[#FFD700] shadow-md shadow-amber-500/10'
                            : 'bg-black/30 border-white/10 hover:border-white/30'
                        }`}
                      >
                        <div>
                          <div className="text-sm font-bold text-white">{st.title}</div>
                          <p className="text-[11px] text-gray-400 mt-1 leading-tight">{st.desc}</p>
                        </div>
                        <span className="text-[10px] font-mono text-amber-300 mt-3 block">{st.tag}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Switch to Step 2 Banner */}
              <div 
                onClick={() => setActiveTab('sommelier')}
                className="p-5 rounded-2xl bg-gradient-to-r from-[#D4AF37]/20 via-amber-500/10 to-transparent border border-[#D4AF37]/40 flex items-center justify-between cursor-pointer hover:bg-[#D4AF37]/30 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <ChefHat className="w-6 h-6 text-[#FFD700]" />
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-[#FFD700]">Proceed to Dish Curation Deck</h4>
                    <p className="text-xs text-gray-400">Select signature heirloom recipes to populate your VIP silver platter.</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-[#FFD700] group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          )}

          {activeTab === 'sommelier' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">Heirloom Culinary Collection</h3>
                  <p className="text-xs text-gray-400">Click any delicacy to add or remove from your bespoke VIP banquet menu.</p>
                </div>
                <span className="text-xs font-mono bg-white/10 px-3 py-1 rounded-full text-amber-300 border border-white/10">
                  {selectedDishes.length} Selected
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {HERITAGE_COLLECTION.map((dish) => {
                  const isSelected = selectedDishes.includes(dish.id);
                  return (
                    <div
                      key={dish.id}
                      onClick={() => toggleDish(dish.id)}
                      className={`p-5 rounded-3xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#D4AF37]/20 via-amber-900/20 to-black/80 border-[#FFD700] shadow-xl'
                          : 'bg-white/[0.02] border-white/10 hover:bg-white/[0.06]'
                      }`}
                    >
                      {isSelected && (
                        <div className="absolute top-0 right-0 bg-[#D4AF37] text-black px-3 py-1 rounded-bl-xl font-bold text-[10px] flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 fill-black text-[#D4AF37]" />
                          <span>VIP PLATED</span>
                        </div>
                      )}

                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                            {dish.category}
                          </span>
                          <span className="text-xs text-gray-500">• {dish.origin}</span>
                        </div>
                        <h4 className="text-base font-black text-white">{dish.name}</h4>
                        <div className="text-xs font-bold text-amber-300 font-serif mb-2">{dish.teluguName}</div>
                        <p className="text-xs text-gray-400 leading-relaxed">{dish.description}</p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                        <span className="text-amber-200/80 font-medium">🍷 Pairing: {dish.pairing}</span>
                        <span className="font-black text-[#FFD700] font-mono">₹{dish.pricePerPlate}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div 
                onClick={() => setActiveTab('pass')}
                className="p-5 rounded-2xl bg-gradient-to-r from-[#D4AF37]/20 via-amber-500/10 to-transparent border border-[#D4AF37]/40 flex items-center justify-between cursor-pointer hover:bg-[#D4AF37]/30 transition-all group mt-6"
              >
                <div className="flex items-center gap-3">
                  <Award className="w-6 h-6 text-[#FFD700]" />
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-[#FFD700]">Finalize & Engrave VIP Pass</h4>
                    <p className="text-xs text-gray-400">Generate your exclusive digital invitation token with Chef authorization.</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-[#FFD700] group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          )}

          {activeTab === 'pass' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-8 rounded-[32px] bg-gradient-to-br from-[#1E1915] via-[#120F0D] to-black border-2 border-[#FFD700]/60 relative shadow-2xl overflow-hidden text-center max-w-xl mx-auto">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-[#FFD700] to-transparent" />
                
                <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 border border-[#FFD700] flex items-center justify-center mx-auto mb-4 text-[#FFD700]">
                  <Crown className="w-8 h-8 animate-bounce" />
                </div>

                <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-amber-400 block font-bold">
                  Official Royal Patronage Token
                </span>
                <h3 className="text-2xl font-black font-serif text-white mt-1">
                  Maharaja Aristocratic Pass
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Authorized by Executive Master Chef N. Varma • Platteria Royal Catering Guild
                </p>

                <div className="my-6 p-6 rounded-2xl bg-black/60 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-left">
                  <div className="space-y-2">
                    <div className="text-xs text-gray-400">Selected Menu Curation:</div>
                    <div className="text-sm font-bold text-white">
                      {selectedDishes.length} Signature Heritage Delicacies
                    </div>
                    <div className="text-xs text-[#FFD700] font-mono">
                      Sensory Harmony: {harmonyScore}% • Tier: {presentationStyle.replace('_', ' ').toUpperCase()}
                    </div>
                    <div className="text-xs text-gray-500">
                      Estimated Investment: ₹{finalPricePerPlate}/plate
                    </div>
                  </div>

                  <div className="p-3 bg-white rounded-2xl shrink-0 shadow-lg">
                    <QrCode className="w-20 h-20 text-black" />
                    <span className="text-[8px] font-mono font-bold text-black block text-center mt-1">VIP-9942</span>
                  </div>
                </div>

                {!passEngraved ? (
                  <button
                    onClick={() => {
                      setPassEngraved(true);
                    }}
                    className="w-full py-4 bg-gradient-to-r from-[#FFD700] via-[#D4AF37] to-[#B8860B] hover:from-[#FFEA70] hover:to-[#D4AF37] text-black font-black rounded-2xl text-sm transition-all shadow-xl shadow-amber-500/20 active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-5 h-5 fill-black" />
                    <span>⚡ Engrave Digital Pass & Seal Booking</span>
                  </button>
                ) : (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-400" />
                      <span>👑 Pass Engraved! Ready for Instant Curation Booking.</span>
                    </div>

                    <button
                      onClick={handleCurateBespokePlatter}
                      className="w-full py-4 bg-[#E67E22] hover:bg-[#D35400] text-white font-black rounded-2xl text-sm transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Proceed to Confirm Banquet Dates</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: THE LIVE RADAR & SILVER PLATTER SIDEBAR (4 COLS) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Live Radar Box */}
          <div className="p-6 rounded-3xl bg-black/60 border border-[#D4AF37]/40 backdrop-blur-xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FFD700] flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 fill-[#FFD700]" /> Sensory Radar
              </span>
              <span className="text-[11px] bg-[#D4AF37]/20 text-[#FFD700] px-2 py-0.5 rounded font-bold font-mono">
                {harmonyScore}% Harmony
              </span>
            </div>

            {/* Simulated Radar Bar Visualizer */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-gray-400">Aroma Resonance</span>
                  <span className="text-amber-300 font-mono">{avgAroma}/100</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-amber-500 to-[#FFD700] transition-all duration-500" style={{ width: `${avgAroma}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-gray-400">Spice & Heat Index</span>
                  <span className="text-orange-400 font-mono">{avgSpice}/100</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-500" style={{ width: `${avgSpice}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-gray-400">Ghee Richness Quotient</span>
                  <span className="text-yellow-300 font-mono">{avgRichness}/100</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-yellow-400 to-amber-200 transition-all duration-500" style={{ width: `${avgRichness}%` }} />
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-white/[0.03] border border-white/5 text-xs text-gray-300 leading-relaxed font-serif italic">
              "The equilibrium of Guntur heat against coastal jaggery sweetness creates an aristocratic Telugu flavor silhouette."
              <span className="block text-[10px] not-italic font-mono text-amber-400/80 mt-1 font-sans font-bold">— Sommelier Masterclass</span>
            </div>
          </div>

          {/* Chef's Silver Platter Summary */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-[#1A1614] to-[#120F0D] border border-white/10 shadow-xl space-y-4">
            <h4 className="text-sm font-black text-white flex items-center justify-between">
              <span>🍽️ Chef's Silver Platter</span>
              <span className="text-xs font-mono text-[#FFD700]">{selectedDishes.length} Items</span>
            </h4>

            {currentDishes.length === 0 ? (
              <div className="p-6 rounded-2xl border border-dashed border-white/20 text-center text-xs text-gray-500">
                No delicacies selected. Choose items from the Curation Deck.
              </div>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {currentDishes.map((d) => (
                  <div key={d.id} className="p-3 rounded-xl bg-white/[0.04] border border-white/5 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-white block">{d.name}</span>
                      <span className="text-[10px] text-amber-300 font-serif">{d.teluguName}</span>
                    </div>
                    <button 
                      onClick={() => toggleDish(d.id)}
                      className="text-gray-500 hover:text-red-400 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Guest Count Tier Input */}
            <div className="pt-4 border-t border-white/10 space-y-2">
              <label className="text-xs text-gray-400 font-bold flex justify-between">
                <span>Expected Aristocratic Guests:</span>
                <span className="text-white font-mono font-black">{guestTier} guests</span>
              </label>
              <input
                type="range"
                min="100"
                max="2500"
                step="50"
                value={guestTier}
                onChange={(e) => setGuestTier(Number(e.target.value))}
                className="w-full accent-[#E67E22] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-gray-500">
                <span>100 Intimate</span>
                <span>2,500 Grand Royal</span>
              </div>
            </div>

            {/* Price Total Card */}
            <div className="p-4 rounded-2xl bg-[#D4AF37]/15 border border-[#FFD700]/30 flex items-center justify-between mt-4">
              <div>
                <span className="text-[10px] text-amber-300 uppercase font-mono block font-bold">Total Platter Rate</span>
                <span className="text-xl font-black text-white font-mono">₹{finalPricePerPlate}<small className="text-xs font-sans font-normal text-gray-400"> /plate</small></span>
              </div>

              <button
                onClick={handleCurateBespokePlatter}
                className="px-4 py-2.5 bg-gradient-to-r from-[#FFD700] to-[#D4AF37] hover:from-white hover:to-[#FFD700] text-black rounded-xl text-xs font-black shadow transition-all active:scale-95 cursor-pointer"
              >
                Book Platter
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
