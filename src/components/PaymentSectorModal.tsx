import React, { useState, useEffect } from 'react';
import { X, QrCode, CreditCard, Landmark, Banknote, ShieldCheck, Copy, CheckCircle2, RefreshCw, Sparkles, ArrowRight, IndianRupee, Timer, Check, AlertCircle, Settings, Save } from 'lucide-react';
import confetti from 'canvas-confetti';
import { OrderStatus, PaymentRecord } from '../types';

interface PaymentSectorModalProps {
  onClose: () => void;
  activeOrder: OrderStatus;
  onPaymentSuccess: (record: PaymentRecord) => void;
  defaultAmount?: number;
}

export const PaymentSectorModal: React.FC<PaymentSectorModalProps> = ({
  onClose,
  activeOrder,
  onPaymentSuccess,
  defaultAmount
}) => {
  const calculatedAdvance = defaultAmount || Math.round(activeOrder.totalPrice * 0.2) || 28800;
  
  const [payMethod, setPayMethod] = useState<'upi' | 'card' | 'netbank' | 'venue'>('upi');
  const [amount, setAmount] = useState<number>(calculatedAdvance);
  const [isCopied, setIsCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const [txnRef, setTxnRef] = useState('');
  const [isQrLoading, setIsQrLoading] = useState(true);

  // Card inputs
  const [cardNo, setCardNo] = useState('4532 •••• •••• 8842');
  const [cardExp, setCardExp] = useState('08/28');
  const [cardCvv, setCardCvv] = useState('882');

  // Custom bank account state to enable user-specific UPI QR routing
  const [customBank, setCustomBank] = useState<{
    bankName: string;
    holderName: string;
    upiId: string;
    accountNo: string;
    ifsc: string;
  } | null>(() => {
    try {
      const saved = localStorage.getItem('inti_bhojanam_bank_account');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isConfiguringBank, setIsConfiguringBank] = useState(false);

  // Form inputs for custom bank creation
  const [formBankName, setFormBankName] = useState(customBank?.bankName || 'ICICI Bank');
  const [formHolderName, setFormHolderName] = useState(customBank?.holderName || '');
  const [formUpiId, setFormUpiId] = useState(customBank?.upiId || '');
  const [formAccountNo, setFormAccountNo] = useState(customBank?.accountNo || '');
  const [formIfsc, setFormIfsc] = useState(customBank?.ifsc || '');
  const [formError, setFormError] = useState('');

  const upiId = customBank ? customBank.upiId : 'intibhojanam.feast@icici';
  const payeeName = customBank ? customBank.holderName : 'Inti Bhojanam';
  const qrApiKey = (import.meta as any).env?.VITE_QR_API_KEY;

  const upiUrl = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&am=${amount}&cu=INR&tn=Order_${activeOrder.id}`;
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiUrl)}&color=12181b&bgcolor=ffffff&qzone=1${qrApiKey ? `&apikey=${qrApiKey}` : ''}`;

  useEffect(() => {
    setIsQrLoading(true);
  }, [amount, customBank]);


  useEffect(() => {
    if (timeLeft <= 0 || isPaid) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isPaid]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSaveCustomBank = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!formHolderName.trim()) {
      setFormError('Please enter Account Holder / Payee Name');
      return;
    }
    if (!formUpiId.trim() || !formUpiId.includes('@')) {
      setFormError('Please enter a valid UPI ID (e.g., business@bank)');
      return;
    }
    if (!formAccountNo.trim() || formAccountNo.length < 8) {
      setFormError('Please enter a valid Account Number (at least 8 digits)');
      return;
    }
    if (!formIfsc.trim() || formIfsc.length < 11) {
      setFormError('Please enter a valid 11-digit IFSC Code');
      return;
    }

    const bankData = {
      bankName: formBankName,
      holderName: formHolderName.trim(),
      upiId: formUpiId.trim().toLowerCase(),
      accountNo: formAccountNo.trim(),
      ifsc: formIfsc.trim().toUpperCase(),
    };

    localStorage.setItem('inti_bhojanam_bank_account', JSON.stringify(bankData));
    setCustomBank(bankData);
    setIsConfiguringBank(false);
  };

  const handleResetCustomBank = () => {
    localStorage.removeItem('inti_bhojanam_bank_account');
    setCustomBank(null);
    setFormHolderName('');
    setFormUpiId('');
    setFormAccountNo('');
    setFormIfsc('');
    setIsConfiguringBank(false);
  };

  const handleSimulatePayment = (methodName: 'UPI QR' | 'Card' | 'Netbanking' | 'Bank Transfer') => {
    setIsProcessing(true);
    const mockRef = `TXN-IB-${Math.floor(100000 + Math.random() * 900000)}`;
    setTxnRef(mockRef);

    setTimeout(() => {
      setIsProcessing(false);
      setIsPaid(true);
      confetti({
        particleCount: 130,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#2ECC71', '#E67E22', '#F1C40F', '#FFFFFF']
      });

      const record: PaymentRecord = {
        txnId: mockRef,
        orderId: activeOrder.id,
        amount: Number(amount),
        method: methodName,
        status: 'Success',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setTimeout(() => {
        onPaymentSuccess(record);
      }, 1800);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-[#F7F3EF] rounded-[32px] max-w-2xl w-full shadow-2xl border border-[#E5E1DA] overflow-hidden flex flex-col relative my-6">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#2D3436] via-[#1E272C] to-[#12181B] text-white flex items-center justify-between relative overflow-hidden">
          <div className="absolute right-0 top-0 w-64 h-64 bg-[#E67E22]/15 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-[#E67E22] text-white flex items-center justify-center font-black text-xl shadow-md shrink-0">
              💳
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold bg-[#E67E22]/30 text-[#FF9933] px-2 py-0.5 rounded uppercase tracking-wider">
                  PAYMENT SECTOR & QR GATEWAY
                </span>
                <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                  ● 256-Bit SSL Secured
                </span>
              </div>
              <h2 className="text-xl lg:text-2xl font-black tracking-tight mt-0.5">
                Lock Catering Reservation
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors relative z-10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Order Summary Strip */}
        <div className="bg-white px-6 py-4 border-b border-[#E5E1DA] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div>
            <span className="text-gray-400 font-bold uppercase block text-[10px]">Catering Event</span>
            <strong className="text-gray-900 text-sm font-black">{activeOrder.eventTitle}</strong>
            <span className="text-gray-500 ml-2">({activeOrder.guestCount} Plates)</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-gray-400 font-bold uppercase block text-[10px]">Total Order Value</span>
              <span className="text-gray-900 font-bold">₹{activeOrder.totalPrice?.toLocaleString() || '1,44,000'}</span>
            </div>
            <div className="h-8 w-[1px] bg-gray-200" />
            <div className="text-right">
              <span className="text-[#E67E22] font-black uppercase block text-[10px]">Payable Now (Advance Token)</span>
              <strong className="text-base font-black text-[#E67E22]">₹{amount.toLocaleString()}</strong>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Left Column: Payment Sector Selection (Spans 5 cols) */}
          <div className="md:col-span-5 space-y-2">
            <span className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider block mb-1">Select Payment Sector</span>
            
            <button
              type="button"
              onClick={() => setPayMethod('upi')}
              className={`w-full p-3.5 rounded-2xl border text-left font-black text-xs transition-all flex items-center justify-between cursor-pointer ${
                payMethod === 'upi' ? 'bg-white border-[#E67E22] shadow-md text-[#E67E22] ring-1 ring-[#E67E22]/30' : 'bg-gray-100/80 border-transparent hover:bg-white text-gray-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <QrCode className={`w-5 h-5 ${payMethod === 'upi' ? 'text-[#E67E22]' : 'text-gray-500'}`} />
                <div>
                  <span className="block text-sm">UPI QR Generation</span>
                  <span className="text-[10px] font-semibold text-gray-400">GPay, PhonePe, Paytm, BHIM</span>
                </div>
              </div>
              <span className="text-[10px] bg-amber-100 text-[#E67E22] font-extrabold px-2 py-0.5 rounded">Fastest</span>
            </button>

            <button
              type="button"
              onClick={() => setPayMethod('card')}
              className={`w-full p-3.5 rounded-2xl border text-left font-black text-xs transition-all flex items-center justify-between cursor-pointer ${
                payMethod === 'card' ? 'bg-white border-[#E67E22] shadow-md text-[#E67E22] ring-1 ring-[#E67E22]/30' : 'bg-gray-100/80 border-transparent hover:bg-white text-gray-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <CreditCard className={`w-5 h-5 ${payMethod === 'card' ? 'text-[#E67E22]' : 'text-gray-500'}`} />
                <div>
                  <span className="block text-sm">Cards & EMI</span>
                  <span className="text-[10px] font-semibold text-gray-400">Visa, Mastercard, RuPay</span>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setPayMethod('netbank')}
              className={`w-full p-3.5 rounded-2xl border text-left font-black text-xs transition-all flex items-center justify-between cursor-pointer ${
                payMethod === 'netbank' ? 'bg-white border-[#E67E22] shadow-md text-[#E67E22] ring-1 ring-[#E67E22]/30' : 'bg-gray-100/80 border-transparent hover:bg-white text-gray-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <Landmark className={`w-5 h-5 ${payMethod === 'netbank' ? 'text-[#E67E22]' : 'text-gray-500'}`} />
                <div>
                  <span className="block text-sm">Netbanking / NEFT</span>
                  <span className="text-[10px] font-semibold text-gray-400">All Indian Banks & Corporate</span>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setPayMethod('venue')}
              className={`w-full p-3.5 rounded-2xl border text-left font-black text-xs transition-all flex items-center justify-between cursor-pointer ${
                payMethod === 'venue' ? 'bg-white border-[#E67E22] shadow-md text-[#E67E22] ring-1 ring-[#E67E22]/30' : 'bg-gray-100/80 border-transparent hover:bg-white text-gray-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <Banknote className={`w-5 h-5 ${payMethod === 'venue' ? 'text-[#E67E22]' : 'text-gray-500'}`} />
                <div>
                  <span className="block text-sm">Pay at Venue</span>
                  <span className="text-[10px] font-semibold text-gray-400">Cash/Cheque on food delivery</span>
                </div>
              </div>
            </button>

            {/* Custom Amount Slider */}
            <div className="pt-3 border-t border-gray-200 mt-3">
              <label className="text-xs font-bold text-gray-700 block mb-1">Adjust Payment Amount (₹)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-sm font-black text-gray-900 focus:outline-none focus:border-[#E67E22]"
              />
              <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-semibold">
                <button type="button" onClick={() => setAmount(Math.round(activeOrder.totalPrice * 0.2) || 28800)} className="hover:text-[#E67E22] underline">20% Token</button>
                <button type="button" onClick={() => setAmount(Math.round(activeOrder.totalPrice * 0.5) || 72000)} className="hover:text-[#E67E22] underline">50% Half</button>
                <button type="button" onClick={() => setAmount(activeOrder.totalPrice || 144000)} className="hover:text-[#E67E22] underline">100% Full</button>
              </div>
            </div>
          </div>

          {/* Right Column: Payment Gateway Interactive Display (Spans 7 cols) */}
          <div className="md:col-span-7 bg-white rounded-3xl border border-[#E5E1DA] p-6 flex flex-col justify-between shadow-inner relative min-h-[340px]">
            {isPaid ? (
              /* SUCCESS RECEIPT VIEW */
              <div className="text-center my-auto space-y-4 animate-in zoom-in duration-300">
                <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-200 block w-fit mx-auto mb-2">
                    {txnRef}
                  </span>
                  <h3 className="text-2xl font-black text-gray-900">Advance Received Successfully!</h3>
                  <p className="text-xs text-gray-600 max-w-sm mx-auto mt-1 font-medium">
                    ₹{amount.toLocaleString()} received via {payMethod.toUpperCase()}. Kitchen cooking schedule is now officially locked.
                  </p>
                </div>
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs font-bold text-[#E67E22]">
                  🎉 Redirecting to Live Kitchen Tracker...
                </div>
              </div>
            ) : isProcessing ? (
              /* PROCESSING LOADER */
              <div className="text-center my-auto space-y-4">
                <div className="w-16 h-16 rounded-full border-4 border-[#E67E22] border-t-transparent animate-spin mx-auto" />
                <h4 className="text-lg font-black text-gray-900">Connecting to Bank Gateway...</h4>
                <p className="text-xs text-gray-500 font-mono">Verifying ₹{amount.toLocaleString()} token...</p>
              </div>
            ) : payMethod === 'upi' ? (
              isConfiguringBank ? (
                /* CUSTOM BANK CREATION FORM */
                <form onSubmit={handleSaveCustomBank} className="flex flex-col justify-between h-full w-full space-y-3.5 text-left animate-fadeIn">
                  <div>
                    <div className="flex items-center justify-between pb-2 border-b border-gray-100 mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-amber-50 text-[#E67E22] flex items-center justify-center">
                          <Landmark className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="text-xs font-black text-gray-900 uppercase">Link Merchant Bank Account</h3>
                          <p className="text-[9px] text-gray-400 font-bold uppercase">Dynamic UPI QR routing</p>
                        </div>
                      </div>
                      {customBank && (
                        <button
                          type="button"
                          onClick={handleResetCustomBank}
                          className="text-[10px] font-bold text-red-500 hover:text-red-700 underline bg-transparent border-none cursor-pointer"
                        >
                          Reset to Default
                        </button>
                      )}
                    </div>

                    {formError && (
                      <div className="p-2.5 mb-3 bg-red-50 border border-red-200 text-red-700 text-[11px] rounded-xl font-bold flex items-center gap-1.5 animate-pulse">
                        <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <div className="space-y-3 text-xs">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block mb-1">Select Bank</label>
                          <select
                            value={formBankName}
                            onChange={(e) => setFormBankName(e.target.value)}
                            className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl font-bold text-gray-900 focus:bg-white focus:border-[#E67E22] focus:outline-none"
                          >
                            <option value="ICICI Bank">ICICI Bank</option>
                            <option value="HDFC Bank">HDFC Bank</option>
                            <option value="State Bank of India">SBI Bank</option>
                            <option value="Axis Bank">Axis Bank</option>
                            <option value="Kotak Mahindra">Kotak Bank</option>
                            <option value="Custom Bank">Other / Custom</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block mb-1">UPI ID (VPA)</label>
                          <input
                            type="text"
                            placeholder="e.g., srisai@icici"
                            value={formUpiId}
                            onChange={(e) => setFormUpiId(e.target.value)}
                            className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl font-mono text-gray-900 font-bold focus:bg-white focus:border-[#E67E22] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block mb-1">Account Holder / Business Payee Name</label>
                        <input
                          type="text"
                          placeholder="e.g., Sri Sai Traditional Catering"
                          value={formHolderName}
                          onChange={(e) => setFormHolderName(e.target.value)}
                          className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl font-bold text-gray-900 focus:bg-white focus:border-[#E67E22] focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block mb-1">Account Number</label>
                          <input
                            type="text"
                            placeholder="e.g., 501003442211"
                            value={formAccountNo}
                            onChange={(e) => setFormAccountNo(e.target.value)}
                            className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl font-mono text-gray-900 font-bold focus:bg-white focus:border-[#E67E22] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider block mb-1">IFSC Code</label>
                          <input
                            type="text"
                            placeholder="e.g., ICIC0000104"
                            value={formIfsc}
                            onChange={(e) => setFormIfsc(e.target.value)}
                            className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl font-mono text-gray-900 font-bold focus:bg-white focus:border-[#E67E22] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                    <button
                      type="button"
                      onClick={() => setIsConfiguringBank(false)}
                      className="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold transition-all cursor-pointer text-center"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2.5 bg-[#E67E22] hover:bg-[#D35400] text-white rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Link Bank A/C</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* UPI QR GENERATOR VIEW */
                <div className="flex flex-col items-center justify-between h-full space-y-4">
                  <div className="flex items-center justify-between w-full">
                    <span className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                      <QrCode className="w-4 h-4 text-[#E67E22]" />
                      <span>Dynamic Catering UPI QR</span>
                    </span>
                    <div className="flex items-center gap-1.5">
                      {customBank ? (
                        <span className="text-[10px] font-bold bg-green-50 text-green-700 border border-green-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                          <Check className="w-3 h-3 text-green-600" /> Linked: {customBank.bankName}
                        </span>
                      ) : qrApiKey ? (
                        <span className="text-[10px] font-bold bg-amber-100 text-[#D35400] border border-amber-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3 text-[#E67E22]" /> Premium QR Active
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200 px-2 py-0.5 rounded-full flex items-center gap-1" title="Plug VITE_QR_API_KEY in secrets to activate premium custom branding.">
                          <AlertCircle className="w-3 h-3 text-slate-500" /> Sandbox QR
                        </span>
                      )}
                      <div className="flex items-center gap-1 text-xs font-mono font-bold bg-red-50 text-red-600 px-2.5 py-1 rounded-full border border-red-200 animate-pulse">
                        <Timer className="w-3.5 h-3.5" />
                        <span>Expires in {formatTime(timeLeft)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Real Dynamic QR Code Image Container */}
                  <div 
                    className={`relative p-3 bg-white border-2 rounded-3xl shadow-md hover:scale-105 transition-transform duration-300 group cursor-pointer flex flex-col items-center justify-center ${
                      customBank ? 'border-green-600 bg-gradient-to-br from-green-50/20 to-white' : qrApiKey ? 'border-[#E67E22] bg-gradient-to-br from-amber-50/50 to-white' : 'border-dashed border-[#E67E22]'
                    }`}
                    onClick={() => handleSimulatePayment('UPI QR')}
                  >
                    <div className="w-44 h-44 relative bg-gray-50 rounded-2xl flex items-center justify-center overflow-hidden border border-gray-100 p-2">
                      {isQrLoading && (
                        <div className="absolute inset-0 bg-white/95 flex flex-col items-center justify-center z-10">
                          <RefreshCw className="w-6 h-6 text-[#E67E22] animate-spin" />
                          <span className="text-[10px] font-bold text-gray-400 mt-2">Generating QR...</span>
                        </div>
                      )}
                      
                      {/* Live generated QR code */}
                      <img 
                        src={qrImageUrl} 
                        alt="Catering Payment QR Code" 
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-contain transition-opacity duration-300 ${isQrLoading ? 'opacity-0' : 'opacity-100'}`}
                        onLoad={() => setIsQrLoading(false)}
                      />
                      
                      {/* Floating mini branding badge in the absolute center of the QR */}
                      <div className="absolute inset-0 m-auto w-10 h-10 bg-white rounded-xl shadow-md flex items-center justify-center border border-[#E67E22]/20 z-10">
                        <span className="text-xl">🍽️</span>
                      </div>
                    </div>
                    
                    <div className="mt-2 flex flex-col items-center">
                      <span className="text-[10px] text-[#E67E22] font-black text-center opacity-90 group-hover:opacity-100 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                        Click QR to auto-verify & simulate scan
                      </span>
                      {customBank ? (
                        <span className="text-[9px] text-green-700 font-bold bg-green-50 px-2 py-0.5 rounded-full mt-1 border border-green-100">
                          Routed to A/C: •••• {customBank.accountNo.slice(-4)}
                        </span>
                      ) : qrApiKey ? (
                        <span className="text-[9px] text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded-full mt-1 border border-amber-100">
                          Secure Key Active: {qrApiKey.substring(0, 6)}••••••••
                        </span>
                      ) : null}
                    </div>
                  </div>

                  {/* UPI ID Strip */}
                  <div className="w-full bg-gray-50 p-3 rounded-2xl border border-gray-200 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-bold text-gray-400 block uppercase">Official Merchant UPI ID</span>
                        <span className="text-xs font-mono font-black text-gray-900 block truncate" title={`${payeeName} (${upiId})`}>
                          {payeeName} ({upiId})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyUpi}
                        className="px-2.5 py-1 bg-white border border-gray-300 hover:border-[#E67E22] rounded-xl text-xs font-bold text-gray-700 hover:text-[#E67E22] transition-colors flex items-center gap-1 cursor-pointer shadow-sm shrink-0"
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{isCopied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>

                    <div className="border-t border-gray-200 pt-1.5 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          setFormBankName(customBank?.bankName || 'ICICI Bank');
                          setFormHolderName(customBank?.holderName || 'Inti Bhojanam');
                          setFormUpiId(customBank?.upiId || 'intibhojanam.feast@icici');
                          setFormAccountNo(customBank?.accountNo || '50100223344551');
                          setFormIfsc(customBank?.ifsc || 'ICIC0000104');
                          setIsConfiguringBank(true);
                        }}
                        className="text-[10px] text-[#E67E22] hover:text-[#D35400] font-black flex items-center gap-1 transition-colors"
                      >
                        <Settings className="w-3 h-3" />
                        <span>{customBank ? '⚙️ Manage Linked Bank Account' : '🏦 Create Bank Account to Enable QR'}</span>
                      </button>

                      {customBank && (
                        <span className="text-[9px] font-mono font-bold text-gray-400">
                          A/C: ••••{customBank.accountNo.slice(-4)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Simulate Customer Payment CTA */}
                  <button
                    type="button"
                    onClick={() => handleSimulatePayment('UPI QR')}
                    className="w-full py-3.5 bg-gradient-to-r from-[#2ECC71] to-[#27AE60] hover:from-[#27AE60] hover:to-[#219653] text-white rounded-xl font-black text-xs shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 animate-bounce"
                  >
                    <Sparkles className="w-4 h-4 text-yellow-200" />
                    <span>⚡ Simulate Customer QR Scan & Pay ₹{amount.toLocaleString()}</span>
                  </button>
                </div>
              )
            ) : payMethod === 'card' ? (
              /* CARD PAYMENT VIEW */
              <div className="flex flex-col justify-between h-full space-y-4">
                <div>
                  <span className="text-xs font-bold text-gray-700 block mb-3">Enter Credit / Debit Card Details</span>
                  <div className="space-y-3">
                    <div>
                      <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Card Number</label>
                      <input
                        type="text"
                        value={cardNo}
                        onChange={(e) => setCardNo(e.target.value)}
                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-mono text-sm font-bold text-gray-900 focus:bg-white focus:border-[#E67E22] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Valid Thru</label>
                        <input
                          type="text"
                          value={cardExp}
                          onChange={(e) => setCardExp(e.target.value)}
                          placeholder="MM/YY"
                          className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-mono text-sm font-bold text-gray-900 focus:bg-white focus:border-[#E67E22] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">CVV Security</label>
                        <input
                          type="password"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          placeholder="•••"
                          className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-mono text-sm font-bold text-gray-900 focus:bg-white focus:border-[#E67E22] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleSimulatePayment('Card')}
                  className="w-full py-4 bg-[#E67E22] hover:bg-[#D35400] text-white rounded-xl font-black text-sm shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-auto active:scale-95"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Authorize & Pay ₹{amount.toLocaleString()}</span>
                </button>
              </div>
            ) : payMethod === 'netbank' ? (
              /* NETBANKING VIEW */
              <div className="flex flex-col justify-between h-full space-y-4">
                <div>
                  <span className="text-xs font-bold text-gray-700 block mb-3">Popular Netbanking & Corporate Banks</span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra', 'Bank of Baroda'].map((bnk, idx) => (
                      <button
                        key={bnk}
                        type="button"
                        onClick={() => handleSimulatePayment('Netbanking')}
                        className={`p-3 rounded-xl border text-xs font-bold transition-all text-left flex items-center gap-2 cursor-pointer ${
                          idx === 0 ? 'bg-amber-50 border-[#E67E22] text-[#E67E22]' : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <Landmark className="w-4 h-4 shrink-0 text-[#E67E22]" />
                        <span className="truncate">{bnk}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-[11px] text-blue-800 font-medium flex items-center gap-2 mt-auto">
                  <AlertCircle className="w-4 h-4 shrink-0 text-blue-600" />
                  <span>Corporate GST invoice (with GSTIN 36AAACI1122Q1Z4) will be sent instantly to registered email upon payment.</span>
                </div>
              </div>
            ) : (
              /* VENUE DELIVERY VIEW */
              <div className="flex flex-col justify-between h-full space-y-4 text-center my-auto">
                <div className="w-16 h-16 rounded-2xl bg-amber-100 text-[#E67E22] flex items-center justify-center mx-auto">
                  <Banknote className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-lg font-black text-gray-900">Pay at Venue Option</h4>
                  <p className="text-xs text-gray-600 max-w-sm mx-auto mt-1 leading-relaxed">
                    Reserve date with ₹0 online. Pay full balance directly to Head Catering Driver via Cash, Cheque, or UPI after taste checking food at your event.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSimulatePayment('Bank Transfer')}
                  className="w-full py-3.5 bg-[#2D3436] hover:bg-[#1a1a1a] text-white rounded-xl font-black text-xs shadow-lg transition-all cursor-pointer active:scale-95"
                >
                  ✓ Confirm Order with Pay at Venue
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Footer Security Notice */}
        <div className="bg-white px-6 py-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500 font-semibold">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-green-600" />
            <span>Inti Bhojanam 100% Refund & On-Time Guarantee</span>
          </span>
          <span>Need billing help? Call +91 98480 22334</span>
        </div>

      </div>
    </div>
  );
};
