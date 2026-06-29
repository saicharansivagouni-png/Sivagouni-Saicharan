export type EventType = 'Wedding' | 'Corporate Lunch' | 'Vana Bhojanam' | 'Griha Pravesham' | 'Birthday Party' | 'Intimate Gathering';

export type DietaryPreference = 'Pure Veg' | 'Non-Veg Mix' | 'Jain & Satvik' | 'Millet & Health';

export interface MenuItem {
  id: string;
  name: string;
  teluguName?: string;
  category: 'Breakfast' | 'Starters' | 'Main Course' | 'Breads & Rice' | 'Desserts' | 'Beverages';
  type: 'veg' | 'non-veg';
  pricePerPlate: number;
  calories: number;
  description: string;
  popular?: boolean;
  image?: string;
  dietaryTags?: ('Vegan' | 'Gluten-Free' | 'Nut-Free')[];
}

export interface PlatterRecommendation {
  id: string;
  title: string;
  teluguTitle: string;
  targetGuests: string;
  pricePerPlate: number;
  description: string;
  items: string[];
  dietary: DietaryPreference;
  aiReasoning?: string;
}

export interface OrderStatus {
  id: string;
  eventTitle: string;
  guestCount: number;
  venue: string;
  deliveryTime: string;
  statusStep: 1 | 2 | 3 | 4 | 5; // 1: Confirmed, 2: Sourcing, 3: Cooking, 4: Quality Check, 5: Dispatched/Delivered
  statusText: string;
  chefName: string;
  driverName?: string;
  driverPhone?: string;
  items: string[];
  totalPrice: number;
}

export type LoyaltyAccount = {
  xp: number;
  tier: 'Bronze Caterer' | 'Silver Host' | 'Gold Epicure' | 'Platinum Maharaja';
  nextTierXp: number;
  availableDiscountPercent: number;
  referralCode: string;
  referralCount: number;
};

export type UserRole = 'guest' | 'admin' | null;

export interface UserAccount {
  id: string;
  name: string;
  phone: string;
  email: string;
  role: 'guest' | 'admin';
  avatar?: string;
  eventDate?: string;
  loyaltyTier?: string;
  city?: string;
  accountType?: 'customer' | 'partner';
}

export interface PaymentRecord {
  txnId: string;
  orderId: string;
  amount: number;
  method: 'UPI QR' | 'Card' | 'Netbanking' | 'Bank Transfer';
  status: 'Success' | 'Pending' | 'Failed';
  timestamp: string;
}

