import React, { useState } from 'react';
import { X, Check, Plus, Trash2, ArrowRight, Sparkles, ChefHat, Search, Filter, FileText } from 'lucide-react';
import { MenuItem, PlatterRecommendation } from '../types';
import { MENU_ITEMS } from '../data/mockData';
import { jsPDF } from 'jspdf';

interface MenuBuilderModalProps {
  onClose: () => void;
  initialPlatter: PlatterRecommendation | null;
  onProceedToCheckout: (selectedItems: MenuItem[], guestCount: number, pricePerPlate: number) => void;
  defaultGuestCount: number;
}

export const MenuBuilderModal: React.FC<MenuBuilderModalProps> = ({
  onClose,
  initialPlatter,
  onProceedToCheckout,
  defaultGuestCount,
}) => {
  // Pre-check items if platter loaded
  const defaultSelectedIds = initialPlatter
    ? MENU_ITEMS.filter(i => initialPlatter.items.includes(i.name) || initialPlatter.items.some(x => i.name.includes(x))).map(i => i.id)
    : ['m1', 'r2', 'd1', 'bev1']; // default Gutti Vankaya, Pulihora, Pootharekulu, Panakam

  const [selectedIds, setSelectedIds] = useState<string[]>(defaultSelectedIds);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [guests, setGuests] = useState<number>(defaultGuestCount || 450);
  const [selectedDietaryTags, setSelectedDietaryTags] = useState<string[]>([]);

  const categories = ['All', 'Breakfast', 'Starters', 'Main Course', 'Breads & Rice', 'Desserts', 'Beverages'];

  const toggleItem = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const toggleDietaryTag = (tag: string) => {
    setSelectedDietaryTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const filteredItems = MENU_ITEMS.filter(item => {
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    const matchesQuery = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (item.teluguName && item.teluguName.includes(searchQuery));
    const matchesDietary = selectedDietaryTags.length === 0 || 
                           (item.dietaryTags && selectedDietaryTags.every(tag => item.dietaryTags?.includes(tag as any)));
    return matchesCat && matchesQuery && matchesDietary;
  });

  const selectedItems = MENU_ITEMS.filter(i => selectedIds.includes(i.id));
  const baseServiceFee = 50;
  const itemsSum = selectedItems.reduce((acc, curr) => acc + curr.pricePerPlate, 0);
  const finalPricePerPlate = baseServiceFee + itemsSum;
  const totalPriceEstimate = finalPricePerPlate * guests;

  const handleDownloadPDF = () => {
    try {
      const doc = new jsPDF();
      const brandColor = { r: 230, g: 126, b: 34 }; // #E67E22
      
      // Page background tint
      doc.setFillColor(247, 243, 239); // Match #F7F3EF
      doc.rect(0, 0, 210, 297, 'F');

      // Top Header Brand Block
      doc.setFillColor(brandColor.r, brandColor.g, brandColor.b);
      doc.rect(0, 0, 210, 38, 'F');
      
      // Brand Title & Tagline
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(22);
      doc.text('INTI BHOJANAM', 15, 18);
      
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.text('PREMIUM TELUGU CATERING & EVENT PLATTER PLANNER', 15, 24);
      doc.text('FSSAI CERTIFIED • FRESH INGREDIENTS • TRADITIONAL BANANA LEAF EXPERIENCE', 15, 29);
      
      // Live Timestamp on Top Right
      const dateStr = new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
      doc.setFontSize(8);
      doc.text(`Doc Ref: IB-${Math.floor(100000 + Math.random() * 900000)}`, 160, 16);
      doc.text(`Generated: ${dateStr}`, 160, 22);
      
      // Secondary Title
      doc.setTextColor(44, 62, 80);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.text('BESPOKE EVENT BANQUET ITINERARY', 15, 52);
      
      // Summary Card / Info Box
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(229, 225, 218); // #E5E1DA
      doc.setLineWidth(0.5);
      doc.rect(15, 58, 180, 42, 'FD');
      
      // Title inside summary card
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(brandColor.r, brandColor.g, brandColor.b);
      doc.text('EVENT DETAIL SUMMARY', 22, 66);
      
      // Divider inside card
      doc.setDrawColor(240, 240, 240);
      doc.line(22, 69, 188, 69);
      
      // Detail Columns
      doc.setTextColor(60, 60, 60);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.text(`Estimated Guest Count:   ${guests} guests`, 22, 76);
      doc.text(`Calculated Base Rate:    INR ${finalPricePerPlate} / plate`, 22, 83);
      doc.text(`Base Setup Support:      INR ${baseServiceFee} / plate`, 22, 90);
      
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(26, 26, 26);
      doc.text(`Grand Total Price Estimate:`, 115, 76);
      doc.setFontSize(14);
      doc.setTextColor(brandColor.r, brandColor.g, brandColor.b);
      doc.text(`INR ${totalPriceEstimate.toLocaleString()}/-`, 115, 83);
      
      doc.setFontSize(8.5);
      doc.setTextColor(120, 120, 120);
      doc.setFont('helvetica', 'italic');
      doc.text(`*Inclusive of logistics, premium services & leaf layouts.`, 115, 90);
      
      // Reset text style for delicacies list
      doc.setTextColor(44, 62, 80);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text('CRAFTED BANQUET PLATTER ITEMS', 15, 114);
      
      let y = 122;
      
      // Grouping items by category
      const categoriesOrder = ['Breakfast', 'Starters', 'Main Course', 'Breads & Rice', 'Desserts', 'Beverages'];
      
      categoriesOrder.forEach((cat) => {
        const itemsInCat = selectedItems.filter(item => item.category === cat);
        if (itemsInCat.length > 0) {
          if (y > 255) {
            doc.addPage();
            doc.setFillColor(247, 243, 239);
            doc.rect(0, 0, 210, 297, 'F');
            y = 22;
          }
          
          // Category Banner
          doc.setFillColor(242, 236, 228); // Safe light color
          doc.rect(15, y - 5, 180, 7, 'F');
          
          doc.setTextColor(brandColor.r, brandColor.g, brandColor.b);
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(9);
          doc.text(cat.toUpperCase(), 18, y);
          y += 8;
          
          itemsInCat.forEach((item) => {
            if (y > 265) {
              doc.addPage();
              doc.setFillColor(247, 243, 239);
              doc.rect(0, 0, 210, 297, 'F');
              y = 22;
            }
            
            // Item Title (Sanitize Unicode to keep Helvetica rendering clean)
            doc.setTextColor(26, 26, 26);
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(9.5);
            
            const sanitizedName = item.name.replace(/[^\x00-\x7F]/g, '');
            doc.text(`• ${sanitizedName}`, 18, y);
            
            // Veg / Non-veg label and pricing
            const vegLabel = item.type === 'veg' ? 'Pure Veg' : 'Non-Veg';
            const extraRate = `+INR ${item.pricePerPlate}/plate`;
            
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(8.5);
            doc.setTextColor(item.type === 'veg' ? 39 : 192, item.type === 'veg' ? 174 : 57, item.type === 'veg' ? 96 : 43); // green or red
            doc.text(`[${vegLabel}]`, 135, y);
            
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(100, 100, 100);
            doc.text(`${item.calories} kcal  |  ${extraRate}`, 155, y);
            y += 5;
            
            // Item Description (Sanitize Unicode)
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(8);
            doc.setTextColor(110, 110, 110);
            const sanitizedDesc = item.description.replace(/[^\x00-\x7F]/g, '');
            const splitDesc = doc.splitTextToSize(sanitizedDesc, 172);
            doc.text(splitDesc, 22, y);
            y += (splitDesc.length * 4) + 3;
          });
          
          y += 2; // Extra gap
        }
      });
      
      // Footer section
      if (y > 255) {
        doc.addPage();
        doc.setFillColor(247, 243, 239);
        doc.rect(0, 0, 210, 297, 'F');
        y = 22;
      }
      
      // Signatures & Disclaimers
      y = Math.max(y, 240);
      
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.3);
      doc.line(15, y, 195, y);
      y += 6;
      
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(60, 60, 60);
      doc.text('Important Booking Guidelines:', 15, y);
      y += 4.5;
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(120, 120, 120);
      doc.text('1. To lock in this pricing, please proceed to checkout and deposit the 15% booking reservation fee.', 15, y);
      y += 3.5;
      doc.text('2. Final guest count updates can be submitted up to 72 hours prior to the live cooking operations.', 15, y);
      y += 3.5;
      doc.text('3. Live tandoor counter setups require adequate venue ventilation and space layout coordination with our crew.', 15, y);
      
      // Footer brand stamp
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(220, 220, 220);
      doc.rect(0, 276, 210, 21, 'F');
      
      doc.setLineWidth(0.5);
      doc.setDrawColor(brandColor.r, brandColor.g, brandColor.b);
      doc.line(0, 276, 210, 276);
      
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(40, 40, 40);
      doc.text('INTI BHOJANAM CATERING SERVICES PVT. LTD.', 15, 284);
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(120, 120, 120);
      doc.text('Catering License: #13624011000843 • Quality Guaranteed • Traditional Flavors Crafted with Pride', 15, 289);
      
      // Save Itinerary
      doc.save(`Inti_Bhojanam_Bespoke_Menu_Itinerary.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Could not generate PDF. Please ensure all fields are correct and try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-[#F7F3EF] border border-[#E5E1DA] rounded-[32px] max-w-5xl w-full h-[92vh] flex flex-col shadow-2xl overflow-y-auto lg:overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Top Header */}
        <div className="p-5 bg-white border-b border-[#E5E1DA] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E67E22]/10 text-[#E67E22] flex items-center justify-center">
              <ChefHat className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-gray-900">Custom Telugu Menu Builder</h2>
                {initialPlatter && (
                  <span className="text-[10px] bg-amber-100 text-[#E67E22] px-2 py-0.5 rounded-full font-bold">
                    Loaded: {initialPlatter.title}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500 font-medium">Pick your favorite dishes • Live per-plate pricing</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-visible lg:overflow-hidden">
          
          {/* Left / Center List */}
          <div className="flex-1 flex flex-col lg:overflow-hidden bg-[#F7F3EF] p-4 lg:p-6">
            
            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-3 mb-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search delicacies (e.g. Biryani, దోస, Pulihora)..."
                  className="w-full bg-white border border-[#E5E1DA] rounded-full pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                      activeCategory === cat
                        ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                        : 'bg-white text-gray-700 border-[#E5E1DA] hover:border-gray-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Dietary Tags Interactive Toggle Filter */}
            <div className="flex items-center gap-2 mb-4 bg-white/75 p-2 rounded-2xl border border-[#E5E1DA] overflow-x-auto scrollbar-none">
              <span className="text-[11px] font-black text-gray-500 uppercase tracking-wider pl-1.5 flex items-center gap-1 shrink-0">
                <Filter className="w-3.5 h-3.5 text-amber-600" /> Dietary:
              </span>
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                {['Vegan', 'Gluten-Free', 'Nut-Free'].map(tag => {
                  const isSelected = selectedDietaryTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => toggleDietaryTag(tag)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border shrink-0 ${
                        isSelected
                          ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                          : 'bg-white text-gray-600 border-[#E5E1DA] hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                      <span>{tag}</span>
                      {isSelected && <Check className="w-3 h-3 text-white" />}
                    </button>
                  );
                })}
                {selectedDietaryTags.length > 0 && (
                  <button
                    onClick={() => setSelectedDietaryTags([])}
                    className="text-xs text-gray-400 hover:text-red-500 font-bold px-2 py-1 transition-colors shrink-0"
                  >
                    Clear All
                  </button>
                )}
              </div>
            </div>

            {/* Grid of Dishes */}
            <div className="flex-1 lg:overflow-y-auto pr-1 pb-4 lg:pb-0">
              {filteredItems.length === 0 ? (
                <div className="h-full min-h-[250px] flex flex-col items-center justify-center bg-white rounded-3xl p-8 text-center border border-[#E5E1DA] shadow-sm">
                  <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3">
                    <Filter className="w-7 h-7" />
                  </div>
                  <h3 className="font-black text-gray-900 text-base">No dishes match your filters</h3>
                  <p className="text-xs text-gray-500 mt-2 max-w-sm leading-relaxed">
                    Try clearing some of your active dietary tags or choosing a different dish category.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('All');
                      setSelectedDietaryTags([]);
                    }}
                    className="mt-4 px-5 py-2 bg-[#E67E22] hover:bg-[#D35400] text-white text-xs font-bold rounded-full transition-colors shadow-md"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2">
                  {filteredItems.map(item => {
                    const isSelected = selectedIds.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        onClick={() => toggleItem(item.id)}
                        className={`bento-item !p-4 cursor-pointer transition-all flex flex-col justify-between ${
                          isSelected
                            ? '!bg-white border-2 !border-[#E67E22] shadow-md ring-2 ring-[#E67E22]/10'
                            : '!bg-white !border-[#E5E1DA] hover:border-gray-400 opacity-90 hover:opacity-100'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className={`w-3 h-3 rounded-sm border flex items-center justify-center text-[8px] font-black shrink-0 ${
                                  item.type === 'veg' ? 'border-green-600 text-green-600' : 'border-red-600 text-red-600'
                                }`}>
                                  ●
                                </span>
                                <h4 className="font-bold text-gray-900 text-sm leading-snug">{item.name}</h4>
                              </div>
                              {item.teluguName && (
                                <div className="text-xs text-[#E67E22] font-semibold mt-0.5">{item.teluguName}</div>
                              )}
                            </div>
                            
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                              isSelected ? 'bg-[#E67E22] text-white' : 'bg-gray-100 text-gray-400'
                            }`}>
                              {isSelected ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                            </div>
                          </div>

                          <p className="text-xs text-gray-600 mt-2 line-clamp-2 leading-relaxed">
                            {item.description}
                          </p>

                          {/* Dietary tags pill list */}
                          {item.dietaryTags && item.dietaryTags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2.5">
                              {item.dietaryTags.map(tag => (
                                <span
                                  key={tag}
                                  className="text-[9px] font-black bg-[#E67E22]/10 text-amber-800 px-2 py-0.5 rounded-full uppercase tracking-wider"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-100 text-xs font-bold">
                          <span className="text-gray-400 font-medium">{item.calories} kcal</span>
                          <span className="text-gray-900">+₹{item.pricePerPlate}/plate</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

          </div>

          {/* Right Summary Sidebar (Bento item style) */}
          <div className="w-full lg:w-80 bg-white border-t lg:border-t-0 lg:border-l border-[#E5E1DA] p-6 flex flex-col justify-between shadow-lg z-10">
            
            <div>
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
                <span className="label text-gray-500 font-bold">Your Crafted Platter</span>
                <span className="text-xs bg-[#E67E22] text-white font-bold px-2 py-0.5 rounded-full">
                  {selectedIds.length} dishes
                </span>
              </div>

              {/* Guest Slider */}
              <div className="mb-5 bg-[#F7F3EF] p-3.5 rounded-2xl border border-[#E5E1DA]">
                <div className="flex justify-between text-xs font-bold text-gray-700 mb-1.5">
                  <span>Guest Count</span>
                  <span className="text-[#E67E22] text-sm">{guests} guests</span>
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
              </div>

              {/* List of picked items */}
              <div className="max-h-48 overflow-y-auto space-y-2 mb-4 pr-1">
                {selectedItems.length === 0 ? (
                  <div className="text-center py-6 text-gray-400 text-xs">
                    No dishes selected yet. Click dishes on the left to add to your platter.
                  </div>
                ) : (
                  selectedItems.map(item => (
                    <div key={item.id} className="flex items-center justify-between text-xs py-1.5 border-b border-gray-50">
                      <span className="truncate pr-2 font-semibold text-gray-800">{item.name}</span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-gray-600 font-bold">₹{item.pricePerPlate}</span>
                        <button onClick={() => toggleItem(item.id)} className="text-gray-400 hover:text-red-500">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Price Calculations & Action */}
            <div className="pt-4 border-t border-gray-200">
              <div className="space-y-1.5 text-xs text-gray-600 mb-4">
                <div className="flex justify-between">
                  <span>Base Service & Leaf Setup</span>
                  <span>₹{baseServiceFee}/plate</span>
                </div>
                <div className="flex justify-between">
                  <span>Selected Delicacies Sum</span>
                  <span>₹{itemsSum}/plate</span>
                </div>
                <div className="flex justify-between font-black text-sm text-gray-900 pt-1 border-t border-gray-100">
                  <span>Total Rate</span>
                  <span className="text-[#E67E22]">₹{finalPricePerPlate} / plate</span>
                </div>
              </div>

              <div className="bg-[#1A1A1A] text-white p-4 rounded-2xl mb-4 text-center">
                <span className="label block text-white/60 mb-0.5">Est. Grand Total</span>
                <div className="text-2xl font-black text-[#E67E22]">
                  ₹{totalPriceEstimate.toLocaleString()}
                </div>
                <span className="text-[10px] text-white/70">for {guests} guests (inclusive of kitchen logistics)</span>
              </div>

              <button
                disabled={selectedItems.length === 0}
                onClick={handleDownloadPDF}
                className="w-full mb-2.5 py-3 rounded-full bg-white border border-[#E67E22] text-[#E67E22] hover:bg-amber-50 disabled:border-gray-300 disabled:text-gray-400 font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                title="Download customized menu itinerary as PDF"
              >
                <FileText className="w-4 h-4" />
                <span>Download Menu PDF</span>
              </button>

              <button
                disabled={selectedItems.length === 0}
                onClick={() => onProceedToCheckout(selectedItems, guests, finalPricePerPlate)}
                className="w-full py-4 rounded-full bg-[#E67E22] hover:bg-[#D35400] disabled:bg-gray-300 text-white font-black text-sm shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
