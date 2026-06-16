/**
 * Database Seeder
 * ================
 * Populates MongoDB with initial menu items.
 * Run: node seed.js
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const MenuItem = require('./models/MenuItem');

dotenv.config();

const menuItems = [
  {
    name: 'Special Masala Dosa',
    description: 'A golden-crisp rice crêpe, generously layered with our signature spiced potato masala, finished with a whisper of house-churned ghee. Served with velvety coconut chutney and aromatic sambar.',
    category: 'South Indian',
    imageUrl: 'https://images.pexels.com/photos/20422138/pexels-photo-20422138.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  },
  {
    name: 'Set Dosa',
    description: 'Three pillowy-soft, sponge-textured dosas crafted from a slow-fermented batter. Delicately yielding to the touch, complemented by our trio of artisanal accompaniments.',
    category: 'South Indian',
    imageUrl: 'https://images.pexels.com/photos/20422126/pexels-photo-20422126.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  },
  {
    name: 'URD Wada Idli Sambar',
    description: 'Cloud-light steamed idlis paired with crisp-outside, fluffy-inside medu vada, bathed in a deeply aromatic sambar brewed with hand-ground spices and seasonal vegetables.',
    category: 'South Indian',
    imageUrl: 'https://images.pexels.com/photos/20422135/pexels-photo-20422135.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
  {
    name: 'Poori',
    description: 'Perfectly puffed golden spheres of whole wheat, fried to ethereal lightness. Accompanied by a robust potato bhaji infused with curry leaves and mustard seed tempering.',
    category: 'South Indian',
    imageUrl: 'https://images.pexels.com/photos/20422124/pexels-photo-20422124.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
  {
    name: 'Uthappa',
    description: 'A thick, spongy rice pancake studded with onions and fresh vegetables, slow-cooked on a seasoned iron griddle. A South Indian heritage dish with deep umami character.',
    category: 'South Indian',
    imageUrl: 'https://images.pexels.com/photos/20422130/pexels-photo-20422130.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
  {
    name: 'Cut Dosa',
    description: 'Our signature dosa, precisely cut into elegant triangular portions, each piece shattering with a satisfying crunch. Enhanced with a fine butter glaze and served with premium chutneys.',
    category: 'South Indian',
    imageUrl: 'https://images.pexels.com/photos/20422133/pexels-photo-20422133.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  },
  {
    name: 'Authentic Rice Plate with Roti',
    description: 'A curated composition of aromatic basmati rice, freshly made rotis, two seasonal curries, rasam, curd, pickle, and papad — the quintessential South Indian grand meal experience.',
    category: 'Meals',
    imageUrl: 'https://images.pexels.com/photos/29148133/pexels-photo-29148133.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  },
  {
    name: 'Premium Punjabi Thali',
    description: 'An opulent North Indian spread featuring handmade naan, rich dal makhani, paneer butter masala, seasonal vegetable, raita, dessert, and fragrant jeera rice on a silver thali.',
    category: 'Meals',
    imageUrl: 'https://images.pexels.com/photos/20446402/pexels-photo-20446402.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  },
  {
    name: 'Masala Papad',
    description: 'Flame-roasted papad crowned with a vibrant melange of finely diced onions, tomatoes, fresh coriander, and a whisper of raw mango — the perfect prelude to any meal.',
    category: 'Sides',
    imageUrl: 'https://images.pexels.com/photos/9738980/pexels-photo-9738980.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
  {
    name: 'Onion Pakoda',
    description: 'Thinly sliced onions bound in a seasoned chickpea flour batter, deep-fried to a shattering golden perfection. Served with mint chutney and a squeeze of fresh lemon.',
    category: 'Sides',
    imageUrl: 'https://images.pexels.com/photos/29547418/pexels-photo-29547418.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
  {
    name: 'Authentic Irani Tea',
    description: 'A legacy recipe — slow-simmered milk tea with a distinctively creamy, layered character. Brewed in the Irani tradition, offering a rich, comforting warmth in every sip.',
    category: 'Beverages',
    imageUrl: 'https://images.pexels.com/photos/36662612/pexels-photo-36662612.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  },
  {
    name: 'Masala Chai',
    description: 'A robust, full-bodied chai infused with hand-crushed ginger, cardamom, cloves, and cinnamon. Each cup is a meditation — bold, aromatic, and deeply soul-warming.',
    category: 'Beverages',
    imageUrl: 'https://images.pexels.com/photos/15211517/pexels-photo-15211517.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding...');
    
    await MenuItem.deleteMany({});
    console.log('Existing menu items cleared.');
    
    await MenuItem.insertMany(menuItems);
    console.log(`${menuItems.length} menu items seeded successfully!`);
    
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seedDB();
