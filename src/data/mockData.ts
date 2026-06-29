import { MenuItem, PlatterRecommendation, OrderStatus, LoyaltyAccount } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  // Breakfast
  { id: 'b1', name: 'Mysore Masala Dosa', teluguName: 'మైసూర్ మసాలా దోస', category: 'Breakfast', type: 'veg', pricePerPlate: 60, calories: 250, description: 'Crispy ghee dosa spread with spicy red chutney and potato bhaji.', popular: true, dietaryTags: ['Nut-Free'] },
  { id: 'b2', name: 'Guntur Idli with Ghee Podi', teluguName: 'గుంటూరు కారం ఇడ్లీ', category: 'Breakfast', type: 'veg', pricePerPlate: 50, calories: 180, description: 'Steamed fluffy idlis topped with fiery Guntur karam podi and pure cow ghee.', dietaryTags: ['Gluten-Free', 'Nut-Free'] },
  { id: 'b3', name: 'Pesarattu Upma', teluguName: 'పెసరట్టు ఉప్మా', category: 'Breakfast', type: 'veg', pricePerPlate: 70, calories: 310, description: 'Green moong crepe filled with savory semolina upma served with ginger chutney.', popular: true, dietaryTags: ['Nut-Free'] },
  { id: 'b4', name: 'Poori with Aloo Kurma', teluguName: 'పూరీ ఆలూ కూర్మా', category: 'Breakfast', type: 'veg', pricePerPlate: 65, calories: 340, description: 'Golden puffed wheat pooris paired with aromatic South Indian potato kurma.', dietaryTags: ['Nut-Free'] },

  // Starters
  { id: 's1', name: 'Mirchi Bajji Platter', teluguName: 'మిర్చి బజ్జీ', category: 'Starters', type: 'veg', pricePerPlate: 80, calories: 220, description: 'Stuffed green chillies deep fried in seasoned chickpea batter, topped with onions.', dietaryTags: ['Vegan', 'Gluten-Free', 'Nut-Free'] },
  { id: 's2', name: 'Apollo Fish', teluguName: 'అపోలో ఫిష్', category: 'Starters', type: 'non-veg', pricePerPlate: 160, calories: 290, description: 'Spicy Hyderabadi boneless fish tossed in curry leaves, green chillies & yogurt.', popular: true, dietaryTags: ['Gluten-Free', 'Nut-Free'] },
  { id: 's3', name: 'Kaju Paneer Pakoda', teluguName: 'కాజు పన్నీర్ పకోడా', category: 'Starters', type: 'veg', pricePerPlate: 140, calories: 320, description: 'Crunchy cashew and soft cottage cheese fritters infused with carom seeds.', dietaryTags: ['Gluten-Free'] },
  { id: 's4', name: 'Golichina Mamsam (Pepper Mutton Fry)', teluguName: 'గోలిచిన మాంసం', category: 'Starters', type: 'non-veg', pricePerPlate: 210, calories: 380, description: 'Traditional Telangana dry pan-roasted mutton with freshly ground black pepper.', popular: true, dietaryTags: ['Gluten-Free', 'Nut-Free'] },

  // Main Course
  { id: 'm1', name: 'Gutti Vankaya Kura', teluguName: 'గుత్తి వంకాయ కూర', category: 'Main Course', type: 'veg', pricePerPlate: 130, calories: 260, description: 'Royal stuffed tender brinjal cooked in peanut, sesame and coconut rich gravy.', popular: true, dietaryTags: ['Vegan', 'Gluten-Free'] },
  { id: 'm2', name: 'Natu Kodi Pulusu', teluguName: 'నాటు కోడి పులుసు', category: 'Main Course', type: 'non-veg', pricePerPlate: 190, calories: 340, description: 'Country chicken simmered in spicy rustic gravy with shallots and coriander.', dietaryTags: ['Gluten-Free', 'Nut-Free'] },
  { id: 'm3', name: 'Andhra Pappu & Ghee', teluguName: 'మామిడికాయ పప్పు', category: 'Main Course', type: 'veg', pricePerPlate: 90, calories: 210, description: 'Comforting yellow lentils slow-cooked with raw mango or tomatoes and tempering.', dietaryTags: ['Gluten-Free', 'Nut-Free'] },
  { id: 'm4', name: 'Nellore Chepala Pulusu', teluguName: 'నెల్లూరు చేపల పులుసు', category: 'Main Course', type: 'non-veg', pricePerPlate: 180, calories: 310, description: 'Tangy tamarind fish curry infused with fenugreek and garlic, authentic coastal taste.', dietaryTags: ['Gluten-Free', 'Nut-Free'] },

  // Breads & Rice
  { id: 'r1', name: 'Hyderabadi Dum Biryani (Chicken/Mutton)', teluguName: 'హైదరాబాదీ దమ్ బిర్యానీ', category: 'Breads & Rice', type: 'non-veg', pricePerPlate: 240, calories: 550, description: 'Fragrant basmati rice layered with marinated meat, saffron and whole spices.', popular: true, dietaryTags: ['Gluten-Free', 'Nut-Free'] },
  { id: 'r2', name: 'Chintapandu Pulihora', teluguName: 'చింతపండు పులిహోర', category: 'Breads & Rice', type: 'veg', pricePerPlate: 85, calories: 290, description: 'Festive tamarind rice tempered with mustard seeds, curry leaves, and crunchy peanuts.', popular: true, dietaryTags: ['Vegan', 'Gluten-Free', 'Nut-Free'] },
  { id: 'r3', name: 'Bagara Annam with Dalcha', teluguName: 'బగారా అన్నం దాల్చా', category: 'Breads & Rice', type: 'veg', pricePerPlate: 110, calories: 380, description: 'Spiced ghee basmati rice served with rich bottle gourd and chana dal dalcha.', dietaryTags: ['Gluten-Free', 'Nut-Free'] },
  { id: 'r4', name: 'Butter Phulka & Jowar Roti', teluguName: 'జొన్న రొట్టె', category: 'Breads & Rice', type: 'veg', pricePerPlate: 50, calories: 140, description: 'Freshly puffed whole wheat phulkas and healthy traditional sorghum flatbreads.', dietaryTags: ['Nut-Free'] },

  // Desserts
  { id: 'd1', name: 'Atreyapuram Pootharekulu', teluguName: 'పూతరేకులు', category: 'Desserts', type: 'veg', pricePerPlate: 90, calories: 190, description: 'Paper-thin rice starch sheets folded with pure ghee, powdered sugar and dry fruits.', popular: true, dietaryTags: ['Gluten-Free'] },
  { id: 'd2', name: 'Nethi Bobbatlu (Puran Poli)', teluguName: 'నేతి బొబ్బట్లు', category: 'Desserts', type: 'veg', pricePerPlate: 75, calories: 280, description: 'Warm sweet sweet sweet flatbread stuffed with Bengal gram and jaggery puran, drizzled with ghee.', popular: true, dietaryTags: ['Nut-Free'] },
  { id: 'd3', name: 'Hyderabadi Double Ka Meetha', teluguName: 'డబుల్ కా మీఠా', category: 'Desserts', type: 'veg', pricePerPlate: 80, calories: 330, description: 'Crispy fried bread slices soaked in saffron milk and cardamom syrup, topped with khoya.', dietaryTags: [] },
  { id: 'd4', name: 'Bellam Junnu', teluguName: 'బెల్లం జున్ను', category: 'Desserts', type: 'veg', pricePerPlate: 95, calories: 180, description: 'Traditional steamed colostrum milk pudding sweetened with organic jaggery and pepper.', dietaryTags: ['Gluten-Free', 'Nut-Free'] },

  // Beverages
  { id: 'bev1', name: 'Panakam & Challa Majjiga', teluguName: 'పానకం & చల్ల మజ్జిగ', category: 'Beverages', type: 'veg', pricePerPlate: 40, calories: 80, description: 'Refreshing jaggery jaggery cardamom cooler and spiced probiotic buttermilk with cilantro.', popular: true, dietaryTags: ['Gluten-Free', 'Nut-Free'] },
  { id: 'bev2', name: 'Filter Coffee & Badam Milk', teluguName: 'ఫిల్టర్ కాఫీ', category: 'Beverages', type: 'veg', pricePerPlate: 45, calories: 110, description: 'Frothy authentic South Indian filter coffee and warm saffron almond milk.', dietaryTags: ['Gluten-Free'] }
];

export const INITIAL_PLATTERS: PlatterRecommendation[] = [
  {
    id: 'p1',
    title: 'The "Vana Bhojanam" Festive Platter',
    teluguTitle: 'వన భోజనం ప్రత్యేక విందు',
    targetGuests: '200 - 500 guests',
    pricePerPlate: 320,
    description: 'Perfect for outdoor community gatherings, temple events, and family reunions. Features traditional banana leaf experience.',
    items: ['Chintapandu Pulihora', 'Gutti Vankaya Kura', 'Andhra Pappu & Ghee', 'Mirchi Bajji Platter', 'Atreyapuram Pootharekulu', 'Panakam & Challa Majjiga'],
    dietary: 'Pure Veg',
    aiReasoning: 'Designed for high guest volume with crowd-pleasing traditional Andhra flavors that hold well in outdoor ambient catering.'
  },
  {
    id: 'p2',
    title: 'Royal Nizam & Andhra Feast',
    teluguTitle: 'రాయల్ నిజాం & ఆంధ్రా దావత్',
    targetGuests: '50 - 1500 guests',
    pricePerPlate: 480,
    description: 'A lavish fusion of authentic Hyderabadi Dum Biryanis and fiery coastal starters. Ideal for weddings and grand receptions.',
    items: ['Hyderabadi Dum Biryani', 'Apollo Fish', 'Golichina Mamsam', 'Bagara Annam with Dalcha', 'Hyderabadi Double Ka Meetha', 'Filter Coffee & Badam Milk'],
    dietary: 'Non-Veg Mix',
    aiReasoning: 'Optimized for celebration dinners requiring high prestige items and protein balance across vegetarian and non-vegetarian guests.'
  },
  {
    id: 'p3',
    title: 'Corporate Smart Box & Tiffins',
    teluguTitle: 'కార్పొరేట్ లంచ్ బాక్స్',
    targetGuests: '20 - 300 guests',
    pricePerPlate: 180,
    description: 'Individual queue-free hygienic bento meal boxes designed for tech parks, seminars, and office boardrooms.',
    items: ['Pesarattu Upma', 'Guntur Idli with Ghee Podi', 'Kaju Paneer Pakoda', 'Bellam Junnu', 'Filter Coffee & Badam Milk'],
    dietary: 'Pure Veg',
    aiReasoning: 'Zero mess, high energy density, rapid distribution catering box tailored for 45-minute corporate lunch breaks.'
  }
];

export const CURRENT_ACTIVE_ORDER: OrderStatus = {
  id: 'ORD-9482',
  eventTitle: 'Hitech City Corporate Anniversary Lunch',
  guestCount: 450,
  venue: 'Cyber Towers Grand Lawn, Madhapur, Hyderabad',
  deliveryTime: 'Today at 12:30 PM',
  statusStep: 3,
  statusText: 'Cooking in Progress',
  chefName: 'Master Chef Subba Rao & Team (Andhra Traditional)',
  driverName: 'Ramesh Goud (Express Refrigerated Van)',
  driverPhone: '+91 98480 12345',
  items: ['Hyderabadi Dum Biryani', 'Gutti Vankaya Kura', 'Paneer Tikka Masala', 'Atreyapuram Pootharekulu'],
  totalPrice: 144000
};

export const INITIAL_LOYALTY: LoyaltyAccount = {
  xp: 2450,
  tier: 'Silver Host',
  nextTierXp: 3000,
  availableDiscountPercent: 15,
  referralCode: 'BHOJANAM500',
  referralCount: 4
};
