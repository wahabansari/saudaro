import type { IconName } from '@/icons';

export type CategorySection = { title: string; links: string[] };
export type MenuCategory = { name: string; icon: IconName; sections: CategorySection[] };

/** Categories shown in the header's Categories menu. Each has sections; each section lists its links. */
export const MENU_CATEGORIES: MenuCategory[] = [
  {
    name: 'Rice & Grains',
    icon: 'package',
    sections: [
      { title: 'Rice', links: ['Basmati rice', 'Parboiled rice', 'Brown rice', 'Broken rice'] },
      { title: 'Grains & pulses', links: ['Wheat & maize', 'Lentils & pulses', 'Oats & barley', 'Chickpeas'] },
      { title: 'Specialty', links: ['Organic rice', 'Jasmine rice', 'Sella rice', 'Rice bran'] },
    ],
  },
  {
    name: 'Spices & Herbs',
    icon: 'package',
    sections: [
      { title: 'Whole spices', links: ['Cumin & coriander', 'Turmeric', 'Black pepper', 'Cardamom'] },
      { title: 'Ground spices', links: ['Chilli & paprika', 'Garam masala', 'Curry powder', 'Ginger powder'] },
      { title: 'Herbs & blends', links: ['Dried herbs', 'Saffron', 'Seasoning blends', 'Pink salt'] },
    ],
  },
  {
    name: 'Textiles & Apparel',
    icon: 'factory',
    sections: [
      { title: 'Fabrics', links: ['Woven fabric', 'Knitwear', 'Denim', 'Home textiles'] },
      { title: 'Garments', links: ['T-shirts & polo', 'Workwear', 'Uniforms', 'Kidswear'] },
      { title: 'Yarn & trims', links: ['Threads & yarn', 'Labels & trims', 'Zippers & buttons', 'Elastic'] },
    ],
  },
  {
    name: 'Leather & Footwear',
    icon: 'truck',
    sections: [
      { title: 'Leather', links: ['Finished leather', 'Raw hides', 'Synthetic leather', 'Suede'] },
      { title: 'Footwear', links: ['Safety footwear', 'Sports shoes', 'Sandals', 'Boots'] },
      { title: 'Goods', links: ['Leather goods', 'Bags & wallets', 'Belts', 'Gloves'] },
    ],
  },
  {
    name: 'Pharma & Medical Supplies',
    icon: 'certificate',
    sections: [
      { title: 'Medicines', links: ['Generic medicines', 'Vitamins & supplements', 'Ayurvedic products', 'Syrups'] },
      { title: 'Medical supplies', links: ['PPE & consumables', 'Surgical gloves', 'Syringes & needles', 'Bandages'] },
      { title: 'Devices', links: ['Medical devices', 'Lab equipment', 'Diagnostic kits', 'Hospital beds'] },
    ],
  },
  {
    name: 'Construction Materials',
    icon: 'building',
    sections: [
      { title: 'Building', links: ['Cement & clinker', 'Steel & rebar', 'Bricks & blocks', 'Sand & aggregates'] },
      { title: 'Finishes', links: ['Tiles & marble', 'Paints & coatings', 'Sanitary ware', 'Ceilings'] },
      { title: 'Hardware', links: ['Pipes & fittings', 'Doors & windows', 'Tools', 'Fasteners'] },
    ],
  },
  {
    name: 'Industrial Machinery',
    icon: 'gear',
    sections: [
      { title: 'Machines', links: ['Textile machinery', 'Packaging machinery', 'Food processing machines', 'CNC machines'] },
      { title: 'Parts', links: ['Spare parts', 'Bearings & gears', 'Pumps & valves', 'Motors'] },
      { title: 'Equipment', links: ['Generators', 'Compressors', 'Welding equipment', 'Cranes & hoists'] },
    ],
  },
  {
    name: 'Chemicals',
    icon: 'chart',
    sections: [
      { title: 'Industrial', links: ['Industrial chemicals', 'Solvents', 'Acids & alkalis', 'Resins'] },
      { title: 'Specialty', links: ['Dyes & pigments', 'Adhesives', 'Lubricants', 'Catalysts'] },
      { title: 'Agro', links: ['Agro-chemicals', 'Fertilizers', 'Pesticides', 'Growth regulators'] },
    ],
  },
  {
    name: 'Packaging & Printing',
    icon: 'archive',
    sections: [
      { title: 'Packaging', links: ['Flexible packaging', 'Corrugated boxes', 'Bottles & jars', 'Pouches'] },
      { title: 'Printing', links: ['Labels & printing', 'Brochures & catalogues', 'Stickers', 'Gift wrap'] },
      { title: 'Materials', links: ['Paper & board', 'Plastic films', 'Foam & cushioning', 'Tapes'] },
    ],
  },
  {
    name: 'Furniture & Home Decor',
    icon: 'home',
    sections: [
      { title: 'Furniture', links: ['Office furniture', 'Outdoor furniture', 'Hotel furniture', 'Kids furniture'] },
      { title: 'Decor', links: ['Handicrafts', 'Wall art', 'Lighting', 'Mirrors'] },
      { title: 'Home', links: ['Kitchenware', 'Bedding', 'Rugs & carpets', 'Curtains'] },
    ],
  },
  {
    name: 'Beauty & Personal Care',
    icon: 'heart',
    sections: [
      { title: 'Skincare', links: ['Skincare', 'Sunscreen', 'Face masks', 'Body lotion'] },
      { title: 'Haircare', links: ['Haircare', 'Hair tools', 'Shampoo', 'Hair oil'] },
      { title: 'Fragrance', links: ['Essential oils', 'Perfumes', 'Soaps', 'Candles'] },
    ],
  },
  {
    name: 'Consumer Electronics',
    icon: 'store',
    sections: [
      { title: 'Devices', links: ['Mobile accessories', 'Audio & wearables', 'Smart home', 'Cameras'] },
      { title: 'Appliances', links: ['Home appliances', 'Kitchen appliances', 'Small appliances', 'Fans'] },
      { title: 'Components', links: ['Cables & chargers', 'Batteries', 'Displays', 'PCB & modules'] },
    ],
  },
  {
    name: 'Automotive & Transportation',
    icon: 'ship',
    sections: [
      { title: 'Parts', links: ['Auto parts', 'Tyres & rubber', 'Batteries', 'Filters'] },
      { title: 'Vehicles', links: ['Two-wheelers', 'Trucks & trailers', 'Buses', 'Three-wheelers'] },
      { title: 'Services', links: ['Car accessories', 'Lubricants', 'Workshop tools', 'Car care'] },
    ],
  },
  {
    name: 'Sports & Entertainment',
    icon: 'star',
    sections: [
      { title: 'Sports', links: ['Sportswear', 'Gym equipment', 'Outdoor gear', 'Team kits'] },
      { title: 'Entertainment', links: ['Musical instruments', 'Party supplies', 'Games & consoles', 'Audio equipment'] },
      { title: 'Fitness', links: ['Yoga mats', 'Bicycles', 'Protective gear', 'Supplements'] },
    ],
  },
  {
    name: 'Toys & Hobbies',
    icon: 'package',
    sections: [
      { title: 'Toys', links: ['Educational toys', 'Outdoor toys', 'Plush toys', 'Ride-on toys'] },
      { title: 'Hobbies', links: ['Hobby & craft', 'Model kits', 'Puzzles', 'Art supplies'] },
      { title: 'Gifts', links: ['Party favours', 'Gift boxes', 'Seasonal decor', 'Greeting cards'] },
    ],
  },
  {
    name: 'Jewelry & Accessories',
    icon: 'certificate',
    sections: [
      { title: 'Jewelry', links: ['Fashion jewelry', 'Gemstones', 'Silver jewelry', 'Gold plated'] },
      { title: 'Accessories', links: ['Bags & wallets', 'Watches', 'Sunglasses', 'Scarves'] },
      { title: 'Bridal', links: ['Bridal sets', 'Hair accessories', 'Brooches', 'Cufflinks'] },
    ],
  },
  {
    name: 'Metals & Minerals',
    icon: 'factory',
    sections: [
      { title: 'Metals', links: ['Copper & brass', 'Aluminium', 'Stainless steel', 'Zinc'] },
      { title: 'Minerals', links: ['Marble & granite', 'Rock salt', 'Gypsum', 'Quartz'] },
      { title: 'Scrap', links: ['Scrap metal', 'Ingots', 'Wire & rod', 'Sheets & coils'] },
    ],
  },
  {
    name: 'Agriculture & Fresh Produce',
    icon: 'globe',
    sections: [
      { title: 'Fresh', links: ['Fresh fruit', 'Vegetables', 'Dates & nuts', 'Herbs'] },
      { title: 'Seeds', links: ['Seeds & grains', 'Seedlings', 'Fertilisers', 'Irrigation'] },
      { title: 'Processed', links: ['Dried fruit', 'Juices & concentrates', 'Frozen produce', 'Pickles'] },
    ],
  },
  {
    name: 'Energy & Renewables',
    icon: 'archive',
    sections: [
      { title: 'Solar', links: ['Solar panels', 'Inverters', 'Solar batteries', 'Mounting systems'] },
      { title: 'Lighting', links: ['LED lighting', 'Street lights', 'Lamps', 'Floodlights'] },
      { title: 'Storage', links: ['Batteries & storage', 'Generators', 'Cables & switchgear', 'UPS'] },
    ],
  },
  {
    name: 'Office & Stationery',
    icon: 'building',
    sections: [
      { title: 'Stationery', links: ['Paper products', 'Writing instruments', 'Files & folders', 'Notebooks'] },
      { title: 'Office supplies', links: ['Office supplies', 'Printers & toner', 'Desk accessories', 'Shredders'] },
      { title: 'Paper', links: ['Calendars', 'Envelopes', 'Labels', 'Presentation boards'] },
    ],
  },
];

export const categorySlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
