import React, { useState } from 'react';
import { X, CheckCircle2, Calendar, MapPin, Phone, User, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BookingWizardModalProps {
  onClose: () => void;
  onOrderConfirmed: (newOrder: any) => void;
  initialGuestCount?: number;
  initialTotalEstimate?: number;
}

export const BookingWizardModal: React.FC<BookingWizardModalProps> = ({
  onClose,
  onOrderConfirmed,
  initialGuestCount = 450,
  initialTotalEstimate = 144000,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [formData, setFormData] = useState({
    name: 'Shiva Gouni',
    phone: '+91 98480 98480',
    email: 'shiva@intibhojanam.com',
    eventTitle: 'Griha Pravesham & Family Get-Together',
    eventDate: new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0],
    venueAddress: 'Plot 42, Jubilee Hills Road No. 36, Hyderabad',
    guestCount: initialGuestCount,
    specialNotes: 'Pure cow ghee preparations. Extra Mirchi bajjis.',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#E67E22', '#2ECC71', '#FF9933', '#FFFFFF']
      });

      const confirmedOrder = {
        id: `IB-${Math.floor(1000 + Math.random() * 9000)}`,
        eventTitle: formData.eventTitle,
        guestCount: formData.guestCount,
        venue: formData.venueAddress,
        deliveryTime: `${formData.eventDate} at 12:30 PM`,
        statusStep: 1,
        statusText: 'Order & Menu Confirmed',
        chefName: 'Master Chef Subba Rao & Team',
        driverName: 'Assigned 2 hrs before event',
        driverPhone: '+91 98480 12345',
        items: ['Hyderabadi Dum Biryani', 'Gutti Vankaya Kura', 'Atreyapuram Pootharekulu', 'Chintapandu Pulihora'],
        totalPrice: initialTotalEstimate
      };

      onOrderConfirmed(confirmedOrder);
      setIsSubmitting(false);
      setStep(3);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-[#F7F3EF] border border-[#E5E1DA] rounded-[32px] max-w-2xl w-full flex flex-col shadow-2xl max-h-[92vh] overflow-y-auto lg:overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#FF9933] to-[#E67E22] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center font-bold">
              🍽️
            </div>
            <div>
              <h2 className="text-xl font-black">Inti Bhojanam Event Booking Wizard</h2>
              <p className="text-xs text-white/90">Step {step} of 3 • Instant Queue-Free Reservation</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 text-gray-800">
          
          {step === 1 && (
            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-4">
              <span className="label text-gray-500 font-bold block mb-1">1. Event Organizer & Date</span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Host / Organizer Name</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(p => ({ ...p, name: e.target.value }))}
                    className="w-full bg-white border border-[#E5E1DA] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">WhatsApp Phone Number</label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData(p => ({ ...p, phone: e.target.value }))}
                    className="w-full bg-white border border-[#E5E1DA] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Event Occasion Name</label>
                <input
                  required
                  type="text"
                  value={formData.eventTitle}
                  onChange={(e) => setFormData(p => ({ ...p, eventTitle: e.target.value }))}
                  className="w-full bg-white border border-[#E5E1DA] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Event Date</label>
                  <input
                    required
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) => setFormData(p => ({ ...p, eventDate: e.target.value }))}
                    className="w-full bg-white border border-[#E5E1DA] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">Guest Capacity</label>
                  <input
                    required
                    type="number"
                    min={10}
                    max={1500}
                    value={formData.guestCount}
                    onChange={(e) => setFormData(p => ({ ...p, guestCount: Number(e.target.value) }))}
                    className="w-full bg-white border border-[#E5E1DA] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Venue Delivery Address</label>
                <input
                  required
                  type="text"
                  value={formData.venueAddress}
                  onChange={(e) => setFormData(p => ({ ...p, venueAddress: e.target.value }))}
                  className="w-full bg-white border border-[#E5E1DA] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#E67E22] hover:bg-[#D35400] text-white font-extrabold text-sm shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                <span>Review & Confirm Order Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <span className="label text-gray-500 font-bold block">2. Reservation Review & Payment Lock</span>
              
              <div className="bg-white p-5 rounded-2xl border border-[#E5E1DA] space-y-3 text-xs text-gray-700">
                <div className="flex justify-between pb-2 border-b border-gray-100 font-bold text-sm text-gray-900">
                  <span>{formData.eventTitle}</span>
                  <span className="text-[#E67E22]">{formData.guestCount} guests</span>
                </div>
                <div className="flex justify-between">
                  <span>Organizer</span>
                  <span>{formData.name} ({formData.phone})</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Venue</span>
                  <span className="truncate max-w-[60%] text-right">{formData.venueAddress}</span>
                </div>
                <div className="flex justify-between">
                  <span>Catering Date</span>
                  <span>{formData.eventDate}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-gray-100 font-black text-sm text-gray-900">
                  <span>Grand Total (All Inclusive)</span>
                  <span className="text-[#E67E22]">₹{initialTotalEstimate.toLocaleString()}</span>
                </div>
              </div>

              <div className="p-4 bg-green-50 rounded-2xl border border-green-200 text-xs text-green-800 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-green-600 shrink-0" />
                <span>
                  <strong>Advance Lock Guarantee:</strong> Pay 20% advance token (₹{Math.round(initialTotalEstimate * 0.2).toLocaleString()}) now to lock dates. Remaining balance payable after venue delivery check.
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-4 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold text-sm transition-colors"
                >
                  Back
                </button>
                <button
                  disabled={isSubmitting}
                  onClick={handleFinish}
                  className="flex-1 py-4 rounded-full bg-[#2ECC71] hover:bg-green-600 text-white font-black text-sm shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? 'Verifying & Reserving...' : 'Pay ₹' + Math.round(initialTotalEstimate * 0.2).toLocaleString() + ' & Confirm Order'}
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-8 space-y-4 animate-in fade-in duration-300">
              <div className="w-20 h-20 rounded-full bg-green-100 text-[#2ECC71] flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              
              <h3 className="text-3xl font-black text-gray-900">
                శుభాకాంక్షలు! Order Confirmed
              </h3>
              <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                Your reservation for <strong>{formData.eventTitle}</strong> has been locked successfully. Master Chef Subba Rao & team have received your order ticket.
              </p>

              <div className="bg-[#F7F3EF] p-4 rounded-2xl max-w-sm mx-auto text-xs text-gray-700 font-mono">
                WhatsApp confirmation sent to {formData.phone}
              </div>

              <button
                onClick={onClose}
                className="btn-pill-accent !py-3.5 !px-8 text-sm font-black shadow-xl mt-4"
              >
                Go to Dashboard & Track Order
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
