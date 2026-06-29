import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { BentoGridDashboard } from './components/BentoGridDashboard';
import { AiPlannerModal } from './components/AiPlannerModal';
import { MenuBuilderModal } from './components/MenuBuilderModal';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { LoyaltyModal } from './components/LoyaltyModal';
import { PricingCalculator } from './components/PricingCalculator';
import { BookingWizardModal } from './components/BookingWizardModal';
import { AuthModal } from './components/AuthModal';
import { RegisterModal } from './components/RegisterModal';
import { PaymentSectorModal } from './components/PaymentSectorModal';
import { AdminDashboard } from './components/AdminDashboard';
import { VipTastingStudio } from './components/VipTastingStudio';
import { AetheriaSandbox } from './components/AetheriaSandbox';
import { FeatureHubModal } from './components/FeatureHubModal';

import { INITIAL_PLATTERS, CURRENT_ACTIVE_ORDER, INITIAL_LOYALTY } from './data/mockData';
import { PlatterRecommendation, OrderStatus, LoyaltyAccount, MenuItem, UserAccount } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('aetheria');
  const [guestCount, setGuestCount] = useState<number>(450);

  const [featuredPlatter, setFeaturedPlatter] = useState<PlatterRecommendation>(INITIAL_PLATTERS[0]);
  const [activeOrder, setActiveOrder] = useState<OrderStatus>(CURRENT_ACTIVE_ORDER);
  const [loyalty, setLoyalty] = useState<LoyaltyAccount>(INITIAL_LOYALTY);

  // Authentication state
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [authModalRole, setAuthModalRole] = useState<'guest' | 'admin'>('guest');

  // Modal triggers
  const [showAiModal, setShowAiModal] = useState<boolean>(false);
  const [showMenuBuilder, setShowMenuBuilder] = useState<boolean>(false);
  const [showTrackingModal, setShowTrackingModal] = useState<boolean>(false);
  const [showLoyaltyModal, setShowLoyaltyModal] = useState<boolean>(false);
  const [showBookingModal, setShowBookingModal] = useState<boolean>(false);
  const [showRegisterModal, setShowRegisterModal] = useState<boolean>(false);
  const [showPaymentModal, setShowPaymentModal] = useState<boolean>(false);
  const [showFeatureHub, setShowFeatureHub] = useState<boolean>(false);

  // Booking wizard initial data
  const [bookingGuests, setBookingGuests] = useState<number>(450);
  const [bookingTotalEstimate, setBookingTotalEstimate] = useState<number>(144000);

  const handleOpenAuth = (role: 'guest' | 'admin' = 'guest') => {
    setAuthModalRole(role);
    setShowAuthModal(true);
  };

  const handleLoginSuccess = (user: UserAccount) => {
    setCurrentUser(user);
    setShowAuthModal(false);
    if (user.role === 'admin') {
      setActiveTab('admin-portal');
    }
  };

  const handleApplyAiRecommendation = (rec: PlatterRecommendation) => {
    setFeaturedPlatter(rec);
    setGuestCount(Number(rec.targetGuests.split(' ')[0]) || 450);
    setShowMenuBuilder(true);
  };

  const handleProceedFromBuilder = (items: MenuItem[], guests: number, ratePerPlate: number) => {
    setBookingGuests(guests);
    setBookingTotalEstimate(ratePerPlate * guests);
    setShowMenuBuilder(false);
    setShowBookingModal(true);
  };

  const handleOrderConfirmed = (newOrder: OrderStatus) => {
    setActiveOrder(newOrder);
    setLoyalty(prev => ({
      ...prev,
      xp: prev.xp + 450
    }));
    setShowPaymentModal(true);
  };

  return (
    <div className="min-h-screen bg-[#F7F3EF] text-[#1A1A1A] flex flex-col selection:bg-[#E67E22] selection:text-white pb-12">
      
      {/* Bento Container wrapper */}
      <div className="bento-container w-full flex-1">
        
        {/* Navbar Header (Bento item style) */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenBooking={() => setShowBookingModal(true)}
          xp={loyalty.xp}
          currentUser={currentUser}
          onOpenAuth={handleOpenAuth}
          onLogout={() => { setCurrentUser(null); setActiveTab('dashboard'); }}
          onOpenRegister={() => setShowRegisterModal(true)}
          onOpenPayment={() => setShowPaymentModal(true)}
          onOpenFeatureHub={() => setShowFeatureHub(true)}
        />

        {/* Tab View Switching */}
        {activeTab === 'admin-portal' && currentUser?.role === 'admin' && (
          <div className="col-span-full">
            <AdminDashboard
              activeOrder={activeOrder}
              onUpdateOrderStatus={setActiveOrder}
              featuredPlatter={featuredPlatter}
              onLogoutAdmin={() => { setCurrentUser(null); setActiveTab('dashboard'); }}
            />
          </div>
        )}

        {activeTab === 'vip-studio' && (
          <div className="col-span-full">
            <VipTastingStudio
              onSelectPlatter={(p) => {
                setFeaturedPlatter(p);
                setShowBookingModal(true);
              }}
              onClose={() => setActiveTab('dashboard')}
            />
          </div>
        )}

        {activeTab === 'aetheria' && (
          <div className="col-span-full">
            <AetheriaSandbox />
          </div>
        )}

        {(activeTab === 'dashboard' || activeTab === 'order-history') && (
          <BentoGridDashboard
            featuredPlatter={featuredPlatter}
            activeOrder={activeOrder}
            loyalty={loyalty}
            guestCount={guestCount}
            setGuestCount={setGuestCount}
            onSelectPlatter={(p) => { setFeaturedPlatter(p); setShowMenuBuilder(true); }}
            onOpenCategory={(cat) => { setShowMenuBuilder(true); }}
            onOpenTracking={() => setShowTrackingModal(true)}
            onOpenLoyalty={() => setShowLoyaltyModal(true)}
            onOpenBooking={() => setShowBookingModal(true)}
            onOpenAiPlanner={() => setShowAiModal(true)}
            initialTab={activeTab === 'order-history' ? 'history' : 'overview'}
            onTabSwitch={(tab) => setActiveTab(tab === 'history' ? 'order-history' : 'dashboard')}
          />
        )}

        {activeTab === 'ai-planner' && (
          <div className="col-span-full">
            <AiPlannerModal
              onClose={() => setActiveTab('dashboard')}
              onApplyRecommendation={handleApplyAiRecommendation}
            />
          </div>
        )}

        {activeTab === 'custom-menu' && (
          <div className="col-span-full">
            <MenuBuilderModal
              onClose={() => setActiveTab('dashboard')}
              initialPlatter={featuredPlatter}
              onProceedToCheckout={handleProceedFromBuilder}
              defaultGuestCount={guestCount}
            />
          </div>
        )}

        {activeTab === 'tracking' && (
          <div className="col-span-full">
            <OrderTrackingModal
              order={activeOrder}
              onClose={() => setActiveTab('dashboard')}
            />
          </div>
        )}

        {activeTab === 'loyalty' && (
          <div className="col-span-full">
            <LoyaltyModal
              loyalty={loyalty}
              onClose={() => setActiveTab('dashboard')}
              onRedeem={() => {
                setShowLoyaltyModal(false);
                setShowBookingModal(true);
              }}
            />
          </div>
        )}

        {activeTab === 'pricing' && (
          <PricingCalculator
            availableLoyaltyDiscount={loyalty.availableDiscountPercent}
            onProceedBooking={(g, total) => {
              setBookingGuests(g);
              setBookingTotalEstimate(total);
              setShowBookingModal(true);
            }}
          />
        )}

      </div>

      {/* Pop-up Modals */}
      {showAiModal && (
        <AiPlannerModal
          onClose={() => setShowAiModal(false)}
          onApplyRecommendation={handleApplyAiRecommendation}
        />
      )}

      {showMenuBuilder && (
        <MenuBuilderModal
          onClose={() => setShowMenuBuilder(false)}
          initialPlatter={featuredPlatter}
          onProceedToCheckout={handleProceedFromBuilder}
          defaultGuestCount={guestCount}
        />
      )}

      {showTrackingModal && (
        <OrderTrackingModal
          order={activeOrder}
          onClose={() => setShowTrackingModal(false)}
        />
      )}

      {showLoyaltyModal && (
        <LoyaltyModal
          loyalty={loyalty}
          onClose={() => setShowLoyaltyModal(false)}
          onRedeem={() => {
            setShowLoyaltyModal(false);
            setShowBookingModal(true);
          }}
        />
      )}

      {showBookingModal && (
        <BookingWizardModal
          onClose={() => setShowBookingModal(false)}
          onOrderConfirmed={handleOrderConfirmed}
          initialGuestCount={bookingGuests || guestCount}
          initialTotalEstimate={bookingTotalEstimate || (guestCount * featuredPlatter.pricePerPlate)}
        />
      )}

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onLoginSuccess={handleLoginSuccess}
          initialRole={authModalRole}
          onSwitchToRegister={() => {
            setShowAuthModal(false);
            setShowRegisterModal(true);
          }}
        />
      )}

      {showRegisterModal && (
        <RegisterModal
          onClose={() => setShowRegisterModal(false)}
          onRegisterSuccess={(newUser) => {
            setCurrentUser(newUser);
            setShowRegisterModal(false);
          }}
          onSwitchToLogin={() => {
            setShowRegisterModal(false);
            handleOpenAuth('guest');
          }}
        />
      )}

      {showPaymentModal && (
        <PaymentSectorModal
          onClose={() => setShowPaymentModal(false)}
          activeOrder={activeOrder}
          onPaymentSuccess={(record) => {
            setShowPaymentModal(false);
            setActiveTab('tracking');
          }}
        />
      )}

      <FeatureHubModal
        isOpen={showFeatureHub}
        onClose={() => setShowFeatureHub(false)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        loyalty={loyalty}
        activeOrder={activeOrder}
        guestCount={guestCount}
        onOpenPayment={() => setShowPaymentModal(true)}
      />

    </div>
  );
}
