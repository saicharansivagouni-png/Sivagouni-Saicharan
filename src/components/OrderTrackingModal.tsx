import React from 'react';
import { X, Truck, ShieldCheck, PhoneCall, ChefHat, CheckCircle2, Clock, MapPin, AlertCircle, Sparkles } from 'lucide-react';
import { OrderStatus } from '../types';

interface OrderTrackingModalProps {
  order: OrderStatus;
  onClose: () => void;
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({ order, onClose }) => {
  const steps = [
    { s: 1, title: 'Order & Menu Confirmed', desc: 'Advance payment verified. Guest capacity locked.', time: '08:30 AM' },
    { s: 2, title: 'Farm Fresh Ingredients Sourced', desc: 'Organic vegetables & tender meats sourced from FSSAI certified suppliers.', time: '09:45 AM' },
    { s: 3, title: 'Live Kitchen Cooking in Progress', desc: 'Master Chef Subba Rao preparing Dum Biryani & Gutti Vankaya under strict hygiene.', time: '10:45 AM (CURRENT)' },
    { s: 4, title: 'Culinary Quality & Taste Certification', desc: 'Temperature inspection & traditional leaf boxing.', time: '11:45 AM (Est)' },
    { s: 5, title: 'Dispatched to Venue', desc: 'Refrigerated van en route to Cyber Towers.', time: '12:15 PM (Est)' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#F7F3EF] border border-[#E5E1DA] rounded-[32px] max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-6 bg-white border-b border-[#E5E1DA] flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="tag !mb-0 !bg-[#2ECC71]/20 !text-green-800 flex items-center gap-1">
                <span className="w-2 h-2 bg-[#2ECC71] rounded-full animate-ping" />
                <span>LIVE ORDER #{order.id}</span>
              </span>
              <span className="text-xs font-bold text-gray-500">• {order.deliveryTime}</span>
            </div>
            <h2 className="text-2xl font-black text-gray-900 mt-2">{order.eventTitle}</h2>
            <p className="text-xs text-gray-500 font-medium flex items-center gap-1 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-[#E67E22]" />
              <span>{order.venue} ({order.guestCount} guests)</span>
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left / Center Timeline */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bento-item !p-6 !bg-white">
              <span className="label text-gray-500 font-bold block mb-4">Real-Time Kitchen & Logistics Timeline</span>

              <div className="relative pl-6 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-200">
                {steps.map((st) => {
                  const isDone = order.statusStep > st.s;
                  const isCurrent = order.statusStep === st.s;
                  return (
                    <div key={st.s} className="relative group">
                      <div className={`absolute -left-[31px] top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        isCurrent
                          ? 'bg-[#E67E22] text-white ring-4 ring-[#E67E22]/20 scale-110 shadow-lg'
                          : isDone
                          ? 'bg-[#2ECC71] text-white'
                          : 'bg-gray-200 text-gray-400'
                      }`}>
                        {isDone ? '✓' : st.s}
                      </div>

                      <div className={`p-4 rounded-2xl border transition-all ${
                        isCurrent
                          ? 'bg-amber-50/50 border-[#E67E22] shadow-sm'
                          : isDone
                          ? 'bg-white border-gray-100 opacity-80'
                          : 'bg-gray-50/50 border-transparent opacity-50'
                      }`}>
                        <div className="flex items-center justify-between gap-2">
                          <h4 className={`font-black text-sm ${isCurrent ? 'text-[#E67E22]' : 'text-gray-900'}`}>
                            {st.title}
                          </h4>
                          <span className="text-[10px] font-bold text-gray-400 bg-white px-2 py-0.5 rounded border border-gray-100">
                            {st.time}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 mt-1">{st.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Included Dishes Card */}
            <div className="bento-item !p-5 !bg-white">
              <span className="label text-gray-500 font-bold block mb-3">Platter Delicacies Under Preparation</span>
              <div className="flex flex-wrap gap-2">
                {order.items.map((item, idx) => (
                  <span key={idx} className="px-3 py-1.5 rounded-full bg-[#F7F3EF] border border-[#E5E1DA] text-xs font-bold text-gray-800 flex items-center gap-1.5">
                    <ChefHat className="w-3.5 h-3.5 text-[#E67E22]" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Logistics Sidebar */}
          <div className="space-y-4">
            
            {/* Live Kitchen Feed Simulation */}
            <div className="bento-item !p-4 !bg-[#1A1A1A] text-white relative overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <span className="tag !mb-0 !bg-red-500/30 !text-red-400 flex items-center gap-1">
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <span>KITCHEN CAM LIVE</span>
                </span>
                <span className="text-[10px] text-white/60 font-mono">CAM-04 (HYD)</span>
              </div>

              <div className="w-full h-36 bg-gray-800 rounded-xl overflow-hidden relative flex items-center justify-center border border-gray-700">
                <div className="absolute inset-0 bg-[radial-gradient(#E67E22_1px,transparent_1px)] [background-size:12px_12px] opacity-20" />
                <div className="text-center z-10">
                  <ChefHat className="w-10 h-10 text-[#E67E22] mx-auto mb-1 animate-bounce" />
                  <div className="text-xs font-bold">Chef Subba Rao Simmering Biryani</div>
                  <div className="text-[10px] text-green-400 mt-1">✓ Core Temp: 92°C (Optimal)</div>
                </div>
              </div>
            </div>

            {/* Driver Contact Card */}
            <div className="bento-item !p-5 !bg-white">
              <span className="label text-gray-500 font-bold block mb-3">Assigned Dispatch Driver</span>
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-black text-lg shrink-0">
                  🚚
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-gray-900">{order.driverName}</h4>
                  <p className="text-xs text-gray-500">{order.driverPhone}</p>
                </div>
              </div>

              <a
                href={`tel:${order.driverPhone}`}
                className="w-full mt-4 py-3 rounded-full bg-[#2ECC71] hover:bg-green-600 text-white font-bold text-xs shadow transition-all flex items-center justify-center gap-2 no-underline"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call Driver Directly</span>
              </a>
            </div>

            {/* Transparency Trust Badges */}
            <div className="bento-item !p-5 bg-amber-50/60 !border-amber-200">
              <span className="label text-[#E67E22] font-bold block mb-2">Inti Bhojanam Guarantee</span>
              <ul className="space-y-2 text-xs text-gray-700 font-medium">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#2ECC71] shrink-0" />
                  <span>100% Pure Peanut Oil & Cow Ghee</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#2ECC71] shrink-0" />
                  <span>Zero Preservatives or Artificial MSG</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#2ECC71] shrink-0" />
                  <span>Eco-Friendly Biodegradable Banana Leaf Plates</span>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
