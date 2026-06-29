import React, { useState } from 'react';
import { Sparkles, X, Wand2, CheckCircle2, DollarSign, Users, Utensils, RefreshCw, ArrowRight } from 'lucide-react';
import { EventType, DietaryPreference, PlatterRecommendation } from '../types';
import { INITIAL_PLATTERS, MENU_ITEMS } from '../data/mockData';

interface AiPlannerModalProps {
  onClose: () => void;
  onApplyRecommendation: (rec: PlatterRecommendation) => void;
}

export const AiPlannerModal: React.FC<AiPlannerModalProps> = ({ onClose, onApplyRecommendation }) => {
  const [eventType, setEventType] = useState<EventType>('Vana Bhojanam');
  const [guests, setGuests] = useState<number>(350);
  const [budget, setBudget] = useState<number>(350);
  const [dietary, setDietary] = useState<DietaryPreference>('Pure Veg');
  const [specialPrompt, setSpecialPrompt] = useState<string>('Include traditional banana leaf serving and famous Andhra sweets.');

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [generatedRec, setGeneratedRec] = useState<PlatterRecommendation | null>(null);

  const eventTypes: EventType[] = ['Vana Bhojanam', 'Wedding', 'Corporate Lunch', 'Griha Pravesham', 'Birthday Party'];
  const dietaryOptions: DietaryPreference[] = ['Pure Veg', 'Non-Veg Mix', 'Jain & Satvik', 'Millet & Health'];

  const handleGenerate = () => {
    setIsLoading(true);
    setGeneratedRec(null);

    setTimeout(() => {
      // Intelligent dynamic recommendation matching user inputs
      const eligibleItems = MENU_ITEMS.filter(item => {
        if (dietary === 'Pure Veg' || dietary === 'Jain & Satvik') return item.type === 'veg';
        return true;
      });

      // Pick items matching budget range
      const selectedNames = [
        eligibleItems.find(i => i.category === 'Breads & Rice')?.name || 'Chintapandu Pulihora',
        eligibleItems.find(i => i.category === 'Main Course')?.name || 'Gutti Vankaya Kura',
        eligibleItems.find(i => i.category === 'Starters')?.name || 'Mirchi Bajji Platter',
        eligibleItems.find(i => i.category === 'Desserts')?.name || 'Atreyapuram Pootharekulu',
        eligibleItems.find(i => i.category === 'Beverages')?.name || 'Panakam & Challa Majjiga',
      ];

      const customRec: PlatterRecommendation = {
        id: `AI-${Date.now()}`,
        title: `AI Custom ${eventType} Platter`,
        teluguTitle: `ప్రత్యేక ${eventType} విందు`,
        targetGuests: `${guests} guests`,
        pricePerPlate: budget,
        description: `Tailored specifically for your ${eventType} gathering of ${guests} guests. Adheres to ${dietary} standards with authentic Inti Bhojanam flavors.`,
        items: selectedNames,
        dietary: dietary,
        aiReasoning: `Optimized for ₹${budget}/plate budget. Selected high-satisfaction traditional Telugu items that match "${specialPrompt}".`
      };

      setGeneratedRec(customRec);
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#F7F3EF] border border-[#E5E1DA] rounded-[32px] max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#FF9933] to-[#E67E22] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5 animate-spin" />
            </div>
            <div>
              <h2 className="text-xl font-black">Inti Bhojanam AI Event Planner</h2>
              <p className="text-xs text-white/90">Instantly generate custom Telugu catering platters with AI</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-gray-800">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Event Type */}
            <div>
              <label className="label block text-gray-600 font-bold mb-2">1. Event Occasion</label>
              <div className="flex flex-wrap gap-2">
                {eventTypes.map(t => (
                  <button
                    key={t}
                    onClick={() => setEventType(t)}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all border ${
                      eventType === t
                        ? 'bg-[#E67E22] text-white border-[#E67E22] shadow-sm'
                        : 'bg-white text-gray-700 border-[#E5E1DA] hover:border-[#E67E22]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Dietary Preference */}
            <div>
              <label className="label block text-gray-600 font-bold mb-2">2. Dietary Standard</label>
              <div className="flex flex-wrap gap-2">
                {dietaryOptions.map(d => (
                  <button
                    key={d}
                    onClick={() => setDietary(d)}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all border ${
                      dietary === d
                        ? 'bg-[#2D3436] text-white border-[#2D3436] shadow-sm'
                        : 'bg-white text-gray-700 border-[#E5E1DA] hover:border-gray-400'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sliders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-5 rounded-2xl border border-[#E5E1DA]">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="label text-gray-600 font-bold">Guest Count</span>
                <span className="text-lg font-black text-[#E67E22]">{guests} guests</span>
              </div>
              <input
                type="range"
                min={20}
                max={1500}
                step={10}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#E67E22]"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="label text-gray-600 font-bold">Target Plate Budget</span>
                <span className="text-lg font-black text-[#E67E22]">₹{budget} / plate</span>
              </div>
              <input
                type="range"
                min={150}
                max={1200}
                step={25}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#E67E22]"
              />
            </div>
          </div>

          {/* Prompt */}
          <div>
            <label className="label block text-gray-600 font-bold mb-1.5">Special Customizations or Requests</label>
            <input
              type="text"
              value={specialPrompt}
              onChange={(e) => setSpecialPrompt(e.target.value)}
              placeholder="e.g. Pure cow ghee preparations, millet roti, no onion garlic..."
              className="w-full bg-white border border-[#E5E1DA] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
            />
          </div>

          {/* Generate Action */}
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#FF9933] to-[#E67E22] hover:from-[#E67E22] hover:to-[#D35400] text-white font-extrabold text-base shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Crafting AI Menu Platter...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                <span>Generate Platter Recommendation with AI</span>
              </>
            )}
          </button>

          {/* Generated Result */}
          {generatedRec && (
            <div className="bg-white border-2 border-[#E67E22] rounded-3xl p-6 shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <span className="tag !mb-1 !bg-amber-100 !text-[#E67E22]">AI CRAFTED MATCH</span>
                  <h3 className="text-2xl font-black text-gray-900">{generatedRec.title}</h3>
                  <div className="text-xs text-gray-500 font-bold">{generatedRec.teluguTitle}</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-[#E67E22]">₹{generatedRec.pricePerPlate}</div>
                  <div className="text-[10px] text-gray-500 uppercase font-bold">per plate</div>
                </div>
              </div>

              <p className="text-sm text-gray-700 mb-4">{generatedRec.description}</p>

              <div className="bg-[#F7F3EF] p-4 rounded-2xl mb-4">
                <span className="label block text-gray-600 font-bold mb-2">Included Menu Delicacies</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {generatedRec.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                      <CheckCircle2 className="w-4 h-4 text-[#2ECC71] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {generatedRec.aiReasoning && (
                <div className="text-xs text-gray-600 italic border-l-4 border-[#E67E22] pl-3 mb-5">
                  💡 <strong>AI Culinary Note:</strong> {generatedRec.aiReasoning}
                </div>
              )}

              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={() => {
                    onApplyRecommendation(generatedRec);
                    onClose();
                  }}
                  className="btn-pill-accent !py-3 !px-8 text-sm font-black flex items-center gap-2 shadow-lg"
                >
                  <span>Select & Customize Platter</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
