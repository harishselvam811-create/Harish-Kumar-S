import { Product, Review, PromoCode, ShippingOption } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Aetheris Pro Noise-Canceling Headphones',
    slug: 'aetheris-pro-headphones',
    brand: 'Aetheris Audio',
    category: 'audio',
    price: 349.99,
    originalPrice: 399.99,
    rating: 4.9,
    reviewCount: 184,
    stock: 28,
    isFeatured: true,
    isTrending: true,
    description: 'Studio-grade acoustic precision with active adaptive noise cancellation and 40-hour ultra battery life.',
    longDescription: 'Engineered for audiophiles and remote professionals alike, the Aetheris Pro combines custom 45mm titanium composite dynamic drivers with hybrid 6-microphone ANC to silence ambient distractions up to 38dB. Features multipoint Bluetooth 5.3, ultra-low latency game mode, lossless USB-C wired DAC listening, and memory-foam ear cushions wrapped in breathable vegan protein leather.',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=1000'
    ],
    features: [
      'Hybrid Adaptive ANC with Transparency Mode',
      '45mm Titanium-Coated Dynamic Audio Drivers',
      '40-Hour Battery with Fast Charge (10m = 5 hours)',
      'Multipoint Connection for seamless laptop/phone switching',
      'Lossless 24-bit/96kHz audio over USB-C audio DAC'
    ],
    specifications: {
      'Driver Size': '45mm Titanium Composite',
      'Frequency Response': '10Hz - 40,000Hz',
      'Battery Life': '40 Hours (ANC ON) / 55 Hours (ANC OFF)',
      'Connectivity': 'Bluetooth 5.3 + 3.5mm Aux + USB-C',
      'Weight': '254 grams',
      'Water Resistance': 'IPX4 Splash Resistant'
    },
    colors: [
      { name: 'Matte Obsidian', hex: '#18181b' },
      { name: 'Moonlight Silver', hex: '#e2e8f0' },
      { name: 'Midnight Navy', hex: '#1e293b' }
    ],
    tags: ['ANC', 'Wireless', 'Audiophile', 'Hi-Res', 'Travel']
  },
  {
    id: 'prod-2',
    name: 'Chronos Ultra Titanium Smartwatch',
    slug: 'chronos-ultra-smartwatch',
    brand: 'Chronos Tech',
    category: 'wearables',
    price: 499.00,
    originalPrice: 549.00,
    rating: 4.8,
    reviewCount: 96,
    stock: 15,
    isFeatured: true,
    isTrending: true,
    isNew: true,
    description: 'Aerospace-grade titanium casing with sapphire crystal OLED display and dual-frequency precision GPS.',
    longDescription: 'The Chronos Ultra is forged from grade 5 titanium with a 3000-nit peak brightness always-on LTPO AMOLED display. Includes multi-sport bio-sensors measuring SpO2, HRV, ECG, skin temperature, and sleep staging. Capable of surviving 100-meter dives with ISO 6425 certification, paired with up to 14 days of typical smart usage.',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=1000'
    ],
    features: [
      'Aerospace Titanium Case with Sapphire Crystal',
      'Dual-Band Multi-Constellation GPS (L1+L5)',
      'ECG & PPG Health Tracking Suite with Fall Detection',
      '10 ATM Water Resistance (100m Dive Capable)',
      '14-Day Battery Life on a Single Magnetic Wireless Charge'
    ],
    specifications: {
      'Display': '1.5-inch LTPO AMOLED (480x480, 3000 nits)',
      'Case Material': 'Grade 5 Titanium',
      'Sensors': 'ECG, SpO2, Optical Heart Rate, Barometer, Temp',
      'Water Rating': '10 ATM (100 meters)',
      'Battery': '500 mAh (14 Days Standard / 48hr GPS)',
      'Compatibility': 'iOS & Android'
    },
    colors: [
      { name: 'Titanium Raw', hex: '#94a3b8' },
      { name: 'Space Black', hex: '#0f172a' },
      { name: 'Alpine Orange', hex: '#ea580c' }
    ],
    tags: ['Titanium', 'GPS', 'Fitness', 'Dive-Ready', 'Health']
  },
  {
    id: 'prod-3',
    name: 'ErgoCraft Nova Mechanical Keyboard',
    slug: 'ergocraft-nova-keyboard',
    brand: 'ErgoCraft',
    category: 'workspace',
    price: 189.50,
    originalPrice: 220.00,
    rating: 4.9,
    reviewCount: 142,
    stock: 42,
    isFeatured: true,
    description: 'Custom gasket-mounted 75% wireless mechanical keyboard with CNC aluminum frame and hot-swap sockets.',
    longDescription: 'Crafted for engineers, creators, and writers. Built with an anodized CNC aluminum chassis, polycarbonate plate, five layers of acoustic sound-dampening poron foam, and factory-lubricated linear switches. Offers seamless tri-mode connectivity (2.4GHz wireless, Bluetooth 5.1, USB-C) and custom RGB per-key lighting mapped via QMK/VIA firmware.',
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=1000'
    ],
    features: [
      'Gasket-Mounted Sound Isolation Structure',
      'Anodized 6063 Aluminum CNC Chassis',
      'Hot-Swappable 5-Pin Switch Sockets',
      'Tri-Mode Wireless (2.4GHz + BT 5.1 + USB-C)',
      'Double-Shot PBT Keycaps (Cherry Profile)'
    ],
    specifications: {
      'Layout': '75% Compact (82 Keys + Rotary Knob)',
      'Switches': 'Factory Lubed Glaze Linear 45g',
      'Keycaps': 'Dye-Sublimated Double-Shot PBT',
      'Battery': '4000 mAh Rechargeable Li-ion',
      'Firmware': 'QMK / VIA Configurable',
      'Weight': '1,450 grams'
    },
    colors: [
      { name: 'Cyber Smoke', hex: '#334155' },
      { name: 'Arctic Ice', hex: '#cbd5e1' },
      { name: 'Botanical Sage', hex: '#4d7c0f' }
    ],
    tags: ['Mechanical', 'Hot-Swap', 'Wireless', 'RGB', 'Aluminum']
  },
  {
    id: 'prod-4',
    name: 'Lumina Vision 4K Gimbal Action Camera',
    slug: 'lumina-vision-4k-camera',
    brand: 'Lumina Optics',
    category: 'cameras',
    price: 389.99,
    originalPrice: 429.99,
    rating: 4.7,
    reviewCount: 78,
    stock: 19,
    isFeatured: false,
    isTrending: true,
    description: '1-inch CMOS sensor 4K/120fps pocket stabilized camera with 3-axis mechanical gimbal and smart tracking.',
    longDescription: 'Turn spontaneous moments into cinema-grade content. The Lumina Vision features an ultra-large 1-inch CMOS sensor delivering clean low-light visuals, 10-bit D-Log M color recording, and active omnidirectional subject tracking 3.0. Features dual touchscreen displays, magnetic accessory snap mounts, and high-fidelity 4-mic stereo audio array.',
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=1000'
    ],
    features: [
      '1-inch CMOS Sensor with 4K/120fps HDR',
      '3-Axis Mechanical Gimbal Stabilization',
      'ActiveTrack 3.0 with AI Facial Recognition',
      'Rotatable 2-inch OLED Touchscreen',
      'Fast Charge: 80% battery in 16 minutes'
    ],
    specifications: {
      'Sensor': '1.0-inch CMOS (20MP)',
      'Max Video': '4K @ 120fps / 1080p @ 240fps',
      'Lens': '20mm equivalent f/2.0 FOV 94°',
      'Audio': '4-Microphone Array with Wind Reduction',
      'Storage': 'MicroSD up to 512GB (UHS-I U3)',
      'Weight': '179 grams'
    },
    colors: [
      { name: 'Matte Graphite', hex: '#1e293b' },
      { name: 'Storm White', hex: '#f8fafc' }
    ],
    tags: ['4K', 'Gimbal', 'Vlogging', 'Stabilizer', 'Creator']
  },
  {
    id: 'prod-5',
    name: 'Aura Halo Smart Ambient Lighting Bar',
    slug: 'aura-halo-smart-light',
    brand: 'Aura Living',
    category: 'smart-home',
    price: 129.00,
    originalPrice: 159.00,
    rating: 4.6,
    reviewCount: 110,
    stock: 50,
    isFeatured: false,
    description: 'Matter-enabled dynamic screen-mirroring monitor lightbar with dual front & back illumination zones.',
    longDescription: 'Optimize eye comfort and desk aesthetics simultaneously. The Aura Halo clamps onto curved or flat monitors without occupying desk space. Features asymmetrical optical design that illuminates your desk with zero screen glare, paired with an addressable back-firing RGB mood aura that syncs with screen games and music via WiFi 6 and Apple HomeKit/Matter.',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1000'
    ],
    features: [
      'Zero-Glare Asymmetric Forward Lighting',
      'Rear Addressable 16M RGB Sync Backlight',
      'Matter, Apple Home, Google Home & Alexa Support',
      'Wireless Desktop Dial Controller Included',
      'Auto-Dimming Ambient Light Sensor'
    ],
    specifications: {
      'CRI Rating': 'Ra ≥ 97 High Color Accuracy',
      'Color Temperature': '2700K - 6500K Adjustable',
      'Input Power': 'USB Type-C (5V/2A)',
      'Protocol': 'Matter over WiFi 6 / Thread / BLE',
      'Fits Monitors': '1mm to 55mm thickness'
    },
    colors: [
      { name: 'Space Gray', hex: '#475569' },
      { name: 'Pure White', hex: '#f1f5f9' }
    ],
    tags: ['Smart Home', 'Matter', 'RGB', 'Desk Setup', 'Ergonomics']
  },
  {
    id: 'prod-6',
    name: 'VoltStream Mag 3-in-1 Fast Wireless Station',
    slug: 'voltstream-mag-wireless-station',
    brand: 'VoltStream',
    category: 'accessories',
    price: 89.99,
    originalPrice: 110.00,
    rating: 4.8,
    reviewCount: 65,
    stock: 35,
    isFeatured: false,
    description: 'Foldable magnetic Qi2 15W wireless charging dock for phone, smartwatch, and earbuds.',
    longDescription: 'Designed for travel minimalism and clean nightstands. Certified Qi2 15W fast magnetic alignment charges your phone in portrait or landscape standby mode, alongside dedicated fast-charging pucks for smartwatch and wireless earbuds. Folds into a sleek pocket-sized disc with aluminum and premium leather trim.',
    images: [
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1622445262464-84b1456045b6?auto=format&fit=crop&q=80&w=1000'
    ],
    features: [
      'Official Qi2 15W Fast Magnetic Wireless Standard',
      'Simultaneous 3-Device High-Speed Charging',
      'Foldable Aerospace Aluminum Travel Form Factor',
      'Foreign Object Detection & Thermal Safeguards',
      'Includes 45W GaN Power Adapter & Braided Cable'
    ],
    specifications: {
      'Total Output': 'Up to 25W Combined (15W Phone + 5W Watch + 5W Buds)',
      'Dimensions': '112 x 70 x 22 mm (Folded)',
      'Weight': '210 grams',
      'Material': 'Aluminum Alloy & Vegan Leather'
    },
    colors: [
      { name: 'Silver Slate', hex: '#64748b' },
      { name: 'Midnight', hex: '#0f172a' }
    ],
    tags: ['MagSafe', 'Qi2', 'Fast Charging', 'Travel', 'Desk']
  },
  {
    id: 'prod-7',
    name: 'Apex Studio Master 4K UltraWide Monitor 34"',
    slug: 'apex-studio-master-34-monitor',
    brand: 'Apex Displays',
    category: 'workspace',
    price: 799.00,
    originalPrice: 899.00,
    rating: 4.9,
    reviewCount: 54,
    stock: 8,
    isFeatured: true,
    isTrending: true,
    description: '34-inch QD-OLED 175Hz Curved 21:9 display with 99.3% DCI-P3 color gamut and 90W USB-C PD.',
    longDescription: 'The ultimate canvas for developers, designers, and video editors. Featuring quantum dot OLED technology offering infinite contrast ratio, true 0.03ms response time, 1800R gentle curve, and factory calibration Delta E < 1. Built-in KVM switch allows one-button switching between your work laptop and desktop setup.',
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=1000'
    ],
    features: [
      'Quantum Dot OLED Panel with 0.03ms GtG Response',
      '175Hz Refresh Rate with AMD FreeSync Premium Pro',
      'Single-Cable 90W USB-C Power Delivery & DisplayPort',
      'Integrated Hardware KVM Switch for Multi-Host Workflows',
      'VESA DisplayHDR True Black 400 Certified'
    ],
    specifications: {
      'Screen Size': '34 inches (21:9 UltraWide)',
      'Resolution': 'UWQHD 3440 x 1440',
      'Panel Type': 'QD-OLED',
      'Color Gamut': '99.3% DCI-P3, 149% sRGB',
      'Ports': '1x USB-C (90W PD), 2x HDMI 2.1, 1x DP 1.4, 4x USB 3.2',
      'Stand': 'Height, Tilt, Swivel Ergonomic Arm'
    },
    colors: [
      { name: 'Titanium Graphite', hex: '#1e293b' }
    ],
    tags: ['OLED', '4K', 'Ultrawide', '175Hz', 'Creator', 'KVM']
  },
  {
    id: 'prod-8',
    name: 'PulseFlow Active True Wireless Earbuds',
    slug: 'pulseflow-active-earbuds',
    brand: 'PulseFlow',
    category: 'audio',
    price: 159.00,
    originalPrice: 189.00,
    rating: 4.7,
    reviewCount: 130,
    stock: 64,
    isFeatured: false,
    description: 'Secure-fit spatial audio earbuds with heart-rate biometric sensor and IP68 sweat & dust proofing.',
    longDescription: 'Engineered for intense workouts and daily commute audio immersion. Features custom beryllium dynamic drivers, real-time spatial head tracking, in-ear heart rate optical sensing, and up to 36 hours of playtime with the wireless Qi charging case.',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&q=80&w=1000'
    ],
    features: [
      'IP68 Waterproof & Sweatproof Rating',
      'Built-in In-Ear Optical Heart Rate Tracking',
      'Dynamic Head-Tracking 3D Spatial Audio',
      '36 Hours Total Battery with Qi Wireless Case',
      'Secure Wingtip Fit for High-Impact Movement'
    ],
    specifications: {
      'Drivers': '11mm Beryllium Dynamic',
      'Battery': '8 Hours Earbuds + 28 Hours Case',
      'Waterproof': 'IP68 Submersible',
      'Bluetooth': '5.3 with LC3 & AAC Codecs',
      'Weight': '5.1g per earbud'
    },
    colors: [
      { name: 'Carbon Black', hex: '#0f172a' },
      { name: 'Glacier White', hex: '#f8fafc' },
      { name: 'Volt Lime', hex: '#65a30d' }
    ],
    tags: ['Earbuds', 'Spatial Audio', 'IP68', 'Fitness', 'Wireless']
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    userName: 'Elena Rostova',
    rating: 5,
    title: 'Unbelievable acoustic staging & battery stamina',
    comment: 'I travel internationally twice a month. The noise cancelling blocks jet engine drone effortlessly, and the battery easily lasted my round-trip from SF to Tokyo without needing a recharge.',
    date: '2026-08-14',
    verifiedPurchase: true,
    helpfulCount: 42
  },
  {
    id: 'rev-2',
    productId: 'prod-1',
    userName: 'David Chen, Lead Software Engineer',
    rating: 5,
    title: 'The USB-C lossless DAC mode is a game changer',
    comment: 'Plugging these directly into my workstation delivers crystal clear FLAC audio while keeping the mic input pristine during team standups. Best headphones I have purchased in years.',
    date: '2026-08-19',
    verifiedPurchase: true,
    helpfulCount: 28
  },
  {
    id: 'rev-3',
    productId: 'prod-2',
    userName: 'Marcus Vance',
    rating: 5,
    title: 'Indestructible titanium build and flawless GPS tracking',
    comment: 'Took this on a 4-day backcountry trek in the Rockies. The dual-band GPS did not drop signal even under heavy canyon canopy. Screen is razor sharp under blistering midday sunlight.',
    date: '2026-08-22',
    verifiedPurchase: true,
    helpfulCount: 19
  },
  {
    id: 'rev-4',
    productId: 'prod-3',
    userName: 'Sarah Jenkins',
    rating: 5,
    title: 'The acoustics on this gasket mount are absolute perfection',
    comment: 'Deep, satisfying creamy sound profile right out of the box with zero metallic ping. The knob is great for volume and timeline scrub in Premiere.',
    date: '2026-08-10',
    verifiedPurchase: true,
    helpfulCount: 35
  }
];

export const PROMO_CODES: PromoCode[] = [
  {
    code: 'CAPSTONE2026',
    discountPercent: 15,
    description: '15% Off Your Full Capstone Order'
  },
  {
    code: 'DEVLAUNCH',
    discountPercent: 20,
    minSpend: 150,
    description: '20% Off Orders over $150'
  },
  {
    code: 'FREESHIP',
    discountFixed: 15,
    description: '$15 Free Shipping Credit'
  }
];

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'ship-std',
    name: 'Standard Ground Delivery',
    description: 'Eco-optimized carbon-neutral shipping',
    price: 0.00,
    estimatedDays: '3-5 Business Days'
  },
  {
    id: 'ship-exp',
    name: 'Express Priority Air',
    description: 'Guaranteed expedited air courier',
    price: 14.99,
    estimatedDays: '1-2 Business Days'
  },
  {
    id: 'ship-overnight',
    name: 'Apex Next-Day White Glove',
    description: 'Priority overnight dispatch with insurance',
    price: 29.99,
    estimatedDays: 'Next Business Morning'
  }
];
