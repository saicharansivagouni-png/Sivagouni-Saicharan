import React, { useState, useEffect } from 'react';
import { ChefHat, Truck, Users, IndianRupee, CheckCircle2, AlertCircle, RefreshCw, ArrowRight, ShieldAlert, Sparkles, Filter, Plus, Calendar, Mail, Check, Send, Eye, Clock } from 'lucide-react';
import { OrderStatus, PlatterRecommendation } from '../types';

interface AdminDashboardProps {
  activeOrder: OrderStatus;
  onUpdateOrderStatus: (updatedOrder: OrderStatus) => void;
  featuredPlatter: PlatterRecommendation;
  onLogoutAdmin: () => void;
}

interface BackendOrder {
  id: string;
  event: string;
  customerName: string;
  email: string;
  plates: number;
  time: string;
  amount: string;
  status: 'pending' | 'confirmed' | 'sourcing' | 'cooking' | 'delivered';
}

interface MockEmail {
  id: string;
  to: string;
  customerName: string;
  orderId: string;
  subject: string;
  body: string;
  triggerStatus: string;
  timestamp: string;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  activeOrder,
  onUpdateOrderStatus,
  featuredPlatter,
  onLogoutAdmin
}) => {
  const [currentStep, setCurrentStep] = useState<number>(activeOrder.statusStep);
  const [driverName, setDriverName] = useState(activeOrder.driverName || 'Ramesh Kumar (Van #04)');
  const [driverPhone, setDriverPhone] = useState(activeOrder.driverPhone || '+91 98480 11223');
  const [isUpdating, setIsUpdating] = useState(false);

  // Live data state from backend
  const [orders, setOrders] = useState<BackendOrder[]>([]);
  const [emails, setEmails] = useState<MockEmail[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedEmail, setSelectedEmail] = useState<MockEmail | null>(null);

  const steps = [
    { s: 1, label: 'Order Confirmed', desc: 'Raw ingredients booked' },
    { s: 2, label: 'Sourcing Ingredients', desc: 'Farm fresh veggies arriving' },
    { s: 3, label: 'Cooking in Kitchen', desc: 'Chefs preparing Telugu feast' },
    { s: 4, label: 'Quality & Taste Check', desc: 'Head chef verification' },
    { s: 5, label: 'Dispatched to Venue', desc: 'Out for delivery' }
  ];

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [ordersRes, emailsRes] = await Promise.all([
        fetch('/api/orders').then(r => r.json()),
        fetch('/api/notifications/emails').then(r => r.json())
      ]);
      if (ordersRes.status === 'success') {
        setOrders(ordersRes.orders);
      }
      if (emailsRes.status === 'success') {
        setEmails(emailsRes.emails);
      }
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdvanceStep = (stepNum: number) => {
    setIsUpdating(true);
    setCurrentStep(stepNum);
    setTimeout(() => {
      setIsUpdating(false);
      onUpdateOrderStatus({
        ...activeOrder,
        statusStep: stepNum as any,
        statusText: steps.find(st => st.s === stepNum)?.desc || 'In Progress',
        driverName,
        driverPhone
      });
    }, 400);
  };

  const handleUpdateOrderStatus = async (orderId: string, oldStatus: string, newStatus: string) => {
    const orderObj = orders.find(o => o.id === orderId);
    try {
      const response = await fetch('/api/orders/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId,
          oldStatus,
          newStatus,
          customerName: orderObj?.customerName,
          customerEmail: orderObj?.email,
          eventName: orderObj?.event
        })
      });
      const data = await response.json();
      if (data.status === 'success') {
        fetchData(); // Refresh list to get updated status and new email logs
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full animate-fadeIn">
      
      {/* 1. Admin Header & Welcome Card (Spans 4 columns) */}
      <div className="bento-item !bg-[#2D3436] !text-white lg:col-span-4 flex flex-col md:flex-row items-center justify-between p-6 rounded-[28px] shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-[#E67E22]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex items-center gap-4 relative z-10 w-full md:w-auto mb-4 md:mb-0">
          <div className="w-14 h-14 rounded-2xl bg-[#E67E22] flex items-center justify-center text-white font-black text-2xl shadow-md shrink-0">
            👨‍🍳
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono bg-[#E67E22]/20 text-[#E67E22] px-2.5 py-0.5 rounded-full font-bold">
                KITCHEN MANAGER
              </span>
              <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                ● Live Dispatch Server
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-white mt-0.5">
              Admin Kitchen Control Center
            </h1>
            <p className="text-white/70 text-xs">
              Manage Telugu catering pipelines, dispatch drivers & monitor live orders.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 relative z-10 w-full md:w-auto justify-end">
          <button
            onClick={onLogoutAdmin}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all"
          >
            Switch to Guest View
          </button>
          <div className="px-4 py-2.5 rounded-xl bg-[#E67E22] text-white font-black text-xs shadow-md flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            <span>Kitchen Mode: ACTIVE</span>
          </div>
        </div>
      </div>

      {/* 2. Live Order Status Controller (Spans 2 columns, 2 rows) */}
      <div className="bento-item !bg-white !border-[#E5E1DA] lg:col-span-2 lg:row-span-2 flex flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#E67E22]">ACTIVE PIPELINE</span>
              <h2 className="text-lg font-black text-gray-900 flex items-center gap-2">
                <span>{activeOrder.eventTitle} ({activeOrder.id})</span>
              </h2>
            </div>
            <span className="text-xs font-bold bg-amber-100 text-[#E67E22] px-3 py-1 rounded-full">
              {activeOrder.guestCount} Guests
            </span>
          </div>

          <p className="text-xs text-gray-600 mb-4 font-medium">
            Click on any kitchen stage below to instantly push live SMS & App notifications to the host.
          </p>

          {/* Interactive Stage Picker */}
          <div className="space-y-2.5 my-4">
            {steps.map((st) => {
              const isActive = currentStep === st.s;
              const isPassed = currentStep > st.s;
              return (
                <div
                  key={st.s}
                  onClick={() => handleAdvanceStep(st.s)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    isActive 
                      ? 'bg-amber-50 border-[#E67E22] shadow-sm ring-1 ring-[#E67E22]/30' 
                      : isPassed 
                      ? 'bg-emerald-50/50 border-emerald-200 text-gray-700' 
                      : 'bg-gray-50 border-gray-200 hover:bg-gray-100 text-gray-500'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${
                      isActive 
                        ? 'bg-[#E67E22] text-white animate-pulse' 
                        : isPassed 
                        ? 'bg-emerald-500 text-white' 
                        : 'bg-gray-300 text-gray-600'
                    }`}>
                      {isPassed ? '✓' : st.s}
                    </div>
                    <div>
                      <strong className={`text-sm block leading-none ${isActive ? 'text-[#E67E22]' : 'text-gray-900'}`}>
                        {st.label}
                      </strong>
                      <small className="text-xs text-gray-500 mt-0.5 block">{st.desc}</small>
                    </div>
                  </div>

                  {isActive && (
                    <span className="text-[10px] bg-[#E67E22] text-white font-bold px-2 py-1 rounded uppercase tracking-wider">
                      Current Stage
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Driver Assignment Input */}
        <div className="pt-4 border-t border-gray-100 mt-4 bg-gray-50 p-4 rounded-2xl">
          <span className="text-xs font-bold text-gray-700 block mb-2">🚚 Assigned Dispatch Driver</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="text"
              value={driverName}
              onChange={(e) => setDriverName(e.target.value)}
              placeholder="Driver Name"
              className="text-xs p-2.5 bg-white border border-gray-200 rounded-xl font-semibold"
            />
            <input
              type="text"
              value={driverPhone}
              onChange={(e) => setDriverPhone(e.target.value)}
              placeholder="Phone"
              className="text-xs p-2.5 bg-white border border-gray-200 rounded-xl font-mono font-semibold"
            />
          </div>
        </div>
      </div>

      {/* 3. Kitchen KPI Stats Card */}
      <div className="bento-item !bg-white !border-[#E5E1DA] lg:col-span-1 flex flex-col justify-between p-6">
        <div>
          <span className="label text-gray-500 font-bold">Today's Feast Volume</span>
          <div className="stat text-3xl font-black text-gray-900 mt-2">1,020 Plates</div>
          <div className="text-xs text-emerald-600 font-bold mt-1">↑ 18% higher than last Saturday</div>
        </div>

        <div className="my-4 space-y-2">
          <div className="flex justify-between text-xs font-semibold text-gray-600">
            <span>Andhra Meals</span>
            <span className="font-bold text-gray-900">650</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-[#E67E22] rounded-full" style={{ width: '65%' }} />
          </div>

          <div className="flex justify-between text-xs font-semibold text-gray-600 pt-1">
            <span>Telangana Specials</span>
            <span className="font-bold text-gray-900">370</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-amber-500 rounded-full" style={{ width: '35%' }} />
          </div>
        </div>

        <div className="text-xs text-gray-500 pt-3 border-t border-gray-100">
          Kitchen Staff on Duty: <strong className="text-gray-900">14 Chefs, 6 Packers</strong>
        </div>
      </div>

      {/* 4. Daily Revenue & Estimate Tracker */}
      <div className="bento-item !bg-amber-500 !text-white lg:col-span-1 flex flex-col justify-between p-6 relative overflow-hidden">
        <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />
        
        <div>
          <div className="flex items-center justify-between">
            <span className="label text-white/80 font-bold">Est. Daily Gross</span>
            <IndianRupee className="w-4 h-4 text-white" />
          </div>
          <div className="stat text-white text-3xl font-extrabold mt-2">₹3,25,700</div>
        </div>

        <div className="my-auto py-4">
          <div className="p-3 bg-black/20 backdrop-blur-sm rounded-xl text-xs font-medium text-white/95 space-y-1">
            <div className="flex justify-between">
              <span>Avg Plate Rate:</span>
              <strong className="font-mono">₹319</strong>
            </div>
            <div className="flex justify-between">
              <span>Pending Quotes:</span>
              <strong>4 Enquiries</strong>
            </div>
          </div>
        </div>

        <button
          onClick={() => alert("Detailed GST invoices & kitchen indent exported.")}
          className="w-full py-2.5 bg-white text-amber-900 hover:bg-amber-50 font-black rounded-xl text-xs shadow transition-all flex items-center justify-center gap-1.5"
        >
          <span>Export Indent & Bills</span>
        </button>
      </div>

      {/* 5. Live Bookings Feed (Spans 2 columns) */}
      <div className="bento-item !bg-white !border-[#E5E1DA] lg:col-span-2 p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="label text-gray-500 font-bold">Recent Host Orders & Enquiries</span>
              <p className="text-[10px] text-gray-500 mt-0.5">Click actions to trigger mock email dispatch.</p>
            </div>
            <button 
              onClick={fetchData} 
              className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-[#E67E22] transition-all"
              title="Refresh Pipeline"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>

          <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-1">
            {orders.length === 0 ? (
              <div className="text-center py-8 text-gray-400 text-xs font-medium">
                No orders loaded. Check server health.
              </div>
            ) : (
              orders.map((ord) => (
                <div key={ord.id} className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200/80 hover:border-gray-300 transition-all">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <strong className="text-sm font-bold text-gray-900">{ord.event}</strong>
                        <span className="text-[10px] font-mono bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full font-bold">{ord.id}</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1 font-medium">
                        Host: <span className="text-gray-700 font-bold">{ord.customerName}</span> • <span className="font-mono text-[11px]">{ord.email}</span>
                      </div>
                      <small className="text-xs text-gray-500 block mt-0.5">
                        {ord.plates} plates • {ord.time}
                      </small>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-black text-gray-900 block">{ord.amount}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full mt-1.5 inline-block capitalize ${
                        ord.status === 'pending'
                          ? 'bg-amber-100 text-amber-700 border border-amber-200'
                          : ord.status === 'confirmed'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : ord.status === 'delivered'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {ord.status}
                      </span>
                    </div>
                  </div>

                  {/* Quick transition triggers when order is 'pending' */}
                  {ord.status === 'pending' && (
                    <div className="mt-3.5 pt-3 border-t border-dashed border-gray-200 flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mr-auto">Transition Order:</span>
                      <button
                        onClick={() => handleUpdateOrderStatus(ord.id, 'pending', 'confirmed')}
                        className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-sm"
                      >
                        <Check className="w-3 h-3" /> Confirm & Notify
                      </button>
                      <button
                        onClick={() => handleUpdateOrderStatus(ord.id, 'pending', 'delivered')}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-sm"
                      >
                        <Send className="w-3 h-3" /> Deliver & Notify
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* 6. Simulated Email Outbox (Spans 2 columns) */}
      <div className="bento-item !bg-white !border-[#E5E1DA] lg:col-span-2 p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
            <div>
              <h3 className="text-sm font-black text-gray-900 flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#E67E22]" />
                <span>📨 Simulated Email Notification Outbox</span>
              </h3>
              <p className="text-[10px] text-gray-500 mt-0.5">Logs triggered on status transitions from 'pending'</p>
            </div>
            <span className="text-[10px] font-bold bg-amber-100 text-[#E67E22] px-2.5 py-0.5 rounded-full uppercase tracking-wider font-mono">
              {emails.length} SENT
            </span>
          </div>

          <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
            {emails.length === 0 ? (
              <div className="text-center py-12 text-gray-400 text-xs font-medium bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
                <Mail className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                No emails triggered yet.<br />
                <span className="text-[10px] text-gray-400 mt-1 block">Transition a 'pending' order above to fire notifications.</span>
              </div>
            ) : (
              emails.map((email) => {
                const isSelected = selectedEmail?.id === email.id;
                return (
                  <div 
                    key={email.id} 
                    className={`rounded-2xl border transition-all text-left ${
                      isSelected 
                        ? 'bg-amber-50/70 border-amber-300 ring-1 ring-amber-300/30' 
                        : 'bg-gray-50/80 border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div 
                      onClick={() => setSelectedEmail(isSelected ? null : email)}
                      className="p-3 cursor-pointer flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] font-black uppercase bg-[#E67E22]/10 text-amber-800 px-2 py-0.5 rounded">
                            {email.triggerStatus}
                          </span>
                          <span className="text-[10px] font-mono text-gray-400">{email.orderId}</span>
                        </div>
                        <h4 className="text-xs font-bold text-gray-800 mt-1 truncate">{email.subject}</h4>
                        <div className="text-[10px] text-gray-500 font-medium mt-0.5">
                          To: <span className="font-semibold text-gray-700">{email.to}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[9px] font-mono text-gray-400">
                          {new Date(email.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        </span>
                        <button className="p-1.5 hover:bg-white rounded-lg text-gray-500 hover:text-[#E67E22] transition-colors bg-white/50">
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Expandable Simulated Email Body */}
                    {isSelected && (
                      <div className="px-4 pb-4 pt-1.5 border-t border-amber-200 text-xs text-gray-700 leading-relaxed bg-white rounded-b-2xl font-sans animate-fadeIn">
                        <div className="bg-amber-50/50 p-2.5 rounded-xl border border-amber-100 mb-3 font-mono text-[10px] space-y-0.5">
                          <div><strong>From:</strong> notifications@intibhojanam.com</div>
                          <div><strong>To:</strong> {email.to} ({email.customerName})</div>
                          <div><strong>Subject:</strong> {email.subject}</div>
                          <div><strong>Sent:</strong> {new Date(email.timestamp).toLocaleString()}</div>
                        </div>
                        <div className="whitespace-pre-wrap font-serif text-gray-800 bg-amber-50/20 p-3 rounded-xl border border-amber-100/50 italic">
                          {email.body}
                        </div>
                        <div className="mt-3 text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Simulated SMTP server successfully logged this transition & dispatched.
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

    </div>
  );
};
