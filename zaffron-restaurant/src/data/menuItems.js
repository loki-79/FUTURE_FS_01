// src/data/menuItems.js

export const CATEGORIES = ['All', 'Starters', 'Mains', 'Breads', 'Desserts'];

export const menuItems = [
  { id: 1, name: 'Punjabi Samosa Chaat', category: 'Starters', tag: 'veg', tagLabel: 'Veg', price: '₹180', spice: '🌶🌶', desc: 'Crispy samosas topped with chickpea curry, mint chutney, and tamarind glaze.', img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80' },
  { id: 2, name: 'Seekh Kebab', category: 'Starters', tag: 'nonveg', tagLabel: 'Non-Veg', price: '₹320', spice: '🌶🌶🌶', desc: 'Minced lamb with aromatic spices, charred in the tandoor, served with raita.', img: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80' },
  { id: 3, name: 'Paneer Tikka', category: 'Starters', tag: 'special', tagLabel: "Chef's Pick", price: '₹280', spice: '🌶🌶', desc: 'Marinated cottage cheese grilled in the tandoor with peppers and onions.', img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80' },
  { id: 4, name: 'Zaffron Butter Chicken', category: 'Mains', tag: 'nonveg', tagLabel: 'Non-Veg', price: '₹420', spice: '🌶', desc: 'Our signature slow-cooked chicken in a velvety tomato-cream sauce with fenugreek.', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80' },
  { id: 5, name: 'Dal Makhani', category: 'Mains', tag: 'special', tagLabel: "Chef's Pick", price: '₹260', spice: '🌶', desc: 'Black lentils slow-cooked overnight with tomatoes, butter, and cream. A classic.', img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80' },
  { id: 6, name: 'Hyderabadi Dum Biryani', category: 'Mains', tag: 'nonveg', tagLabel: 'Non-Veg', price: '₹480', spice: '🌶🌶🌶', desc: 'Aged basmati rice layered with marinated chicken, sealed and slow-cooked dum style.', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80' },
  { id: 7, name: 'Garlic Butter Naan', category: 'Breads', tag: 'veg', tagLabel: 'Veg', price: '₹80', spice: '—', desc: 'Hand-stretched naan topped with roasted garlic and fresh coriander butter.', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80' },
  { id: 8, name: 'Lachha Paratha', category: 'Breads', tag: 'veg', tagLabel: 'Veg', price: '₹70', spice: '—', desc: 'Multi-layered whole wheat flatbread cooked on the tawa with ghee. Flaky and crisp.', img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80' },
  { id: 9, name: 'Gulab Jamun', category: 'Desserts', tag: 'veg', tagLabel: 'Veg', price: '₹160', spice: '—', desc: 'Soft milk-solid dumplings soaked in rose-saffron syrup, served warm with ice cream.', img: 'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=600&q=80' },
  { id: 10, name: 'Mango Kulfi', category: 'Desserts', tag: 'special', tagLabel: 'Seasonal', price: '₹140', spice: '—', desc: 'Creamy frozen dessert made with Alphonso mango, pistachios, and cardamom.', img: 'https://images.unsplash.com/photo-1601303516534-bf4b5f51e785?w=600&q=80' },
];

export const galleryImages = [
  { id: 1, url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=70', alt: 'Butter Chicken' },
  { id: 2, url: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400&q=70', alt: 'Kitchen' },
  { id: 3, url: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=70', alt: 'Spices' },
  { id: 4, url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=70', alt: 'Biryani' },
  { id: 5, url: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=70', alt: 'Paneer' },
  { id: 6, url: 'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=400&q=70', alt: 'Dessert' },
  { id: 7, url: 'https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=400&q=70', alt: 'Special' },
  { id: 8, url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=70', alt: 'Dal' },
];

export const testimonials = [
  { id: 1, stars: '★★★★★', text: "The Hyderabadi Biryani here is the best I've had outside of the old city. Authentic flavours, generous portions, and the ambiance is just perfect for a special evening.", name: 'Rajesh Kumar', detail: 'Visited 8 times · Visakhapatnam', initials: 'RK' },
  { id: 2, stars: '★★★★★', text: 'We celebrated our anniversary here and the staff made it unforgettable. The Zaffron Butter Chicken and the Garlic Naan — an absolute match made in heaven.', name: 'Priya & Suresh', detail: 'Anniversary dinner · Regular guests', initials: 'PS' },
  { id: 3, stars: '★★★★★', text: 'I brought my entire team of 12 here for a work dinner. Zaffron handled it seamlessly — the food was exceptional, service was warm, and everyone left raving about it.', name: 'Ananya Mehta', detail: 'Corporate event · 12 guests', initials: 'AM' },
];

export const specials = [
  { id: 1, icon: '🥘', name: 'Raan-e-Zaffron', desc: 'Slow-roasted whole lamb leg, 8-hour marination', price: '₹1,200' },
  { id: 2, icon: '🍤', name: 'Coastal Prawn Masala', desc: 'Tiger prawns in Vizag-style coconut curry', price: '₹680' },
  { id: 3, icon: '🌿', name: 'Jackfruit Kofta Curry', desc: "Chef's vegan creation — rich and hearty", price: '₹380' },
];
