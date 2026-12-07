import {
  AnalyticsState,
  BusinessProfile,
  CustomerPersona,
  GeneratedPost,
  ImprovementTip,
  MarketingIdea,
  OfferItem,
  Product,
} from '../types';

export const HERO_IMAGE_PATH = '/src/assets/images/shop_welcome_hero_1796637386388.jpg';

export const DEFAULT_PROFILE: BusinessProfile = {
  name: 'Sunbeam Corner Bakery',
  category: 'Bakery & Coffee Shop',
  location: 'Maple Street, Brookside',
  tone: 'Friendly & Warm',
  description:
    'Neighborhood sourdough bakery and coffee bar baking fresh croissants, country loaves, and seasonal fruit tarts every morning using local farm ingredients.',
  hours: 'Tue–Sun, 7:00 AM – 4:00 PM',
  contactOrLink: 'Order at counter or WhatsApp +1 (555) 234-8910',
};

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Morning Butter Croissant Box (4 pcs)',
    price: 14.5,
    unit: 'box',
    category: 'Pastries',
    description: 'Flaky, golden hand-laminated croissants baked fresh at 6:30 AM. Ideal for family breakfast or office sharing.',
    featured: true,
    createdAt: '2026-12-01',
  },
  {
    id: 'prod-2',
    name: 'Country Sourdough Loaf',
    price: 8.0,
    unit: 'loaf',
    category: 'Bread',
    description: 'Slow-fermented 24-hour sourdough with a crisp caramelized crust and soft, tangy crumb.',
    featured: true,
    createdAt: '2026-12-02',
  },
  {
    id: 'prod-3',
    name: 'Honey Oat Iced Latte',
    price: 5.25,
    unit: 'cup',
    category: 'Drinks',
    description: 'Double espresso shaken over ice with creamy oat milk and local wildflower honey.',
    featured: false,
    createdAt: '2026-12-04',
  },
];

export const DEFAULT_POSTS: GeneratedPost[] = [
  {
    id: 'post-1',
    channel: 'Instagram',
    goal: 'Morning walk-in traffic',
    productName: 'Morning Butter Croissant Box (4 pcs)',
    headline: 'Fresh out of the oven on Maple Street',
    caption:
      'Skip the breakfast rush and bring home a warm box of 4 butter croissants, baked crisp and flaky this morning at Sunbeam Corner Bakery. Pair it with an iced honey oat latte before your commute.',
    hashtags: ['#BrooksideBakery', '#FreshCroissants', '#ShopLocal', '#MorningCoffee'],
    callToAction: 'Stop by Maple Street before 11 AM while boxes are still warm.',
    posted: true,
    createdAt: '2026-12-05',
  },
];

export const DEFAULT_IDEAS: MarketingIdea[] = [
  {
    id: 'idea-1',
    title: 'Early Bird Coffee + Pastry Pairing',
    effort: 'Low',
    timeframe: 'Weekdays 7–9 AM',
    summary: 'Offer a $1.50 pairing discount when morning commuters buy a coffee and any pastry together before 9 AM.',
    steps: [
      'Write a simple chalkboard sign by the front door mentioning the 7–9 AM combo.',
      'Post a quick morning photo on Instagram Stories and WhatsApp Status.',
      'Remind regular coffee buyers at the register when they order.',
    ],
    whyItWorks: 'Turns single-cup coffee buyers into higher-value morning orders without needing paid ads.',
    saved: true,
  },
  {
    id: 'idea-2',
    title: 'Weekend Family Loaf Pre-Order',
    effort: 'Medium',
    timeframe: 'Every Thursday–Friday',
    summary: 'Let neighborhood families reserve Saturday sourdough loaves and pastry boxes via WhatsApp so they never miss out.',
    steps: [
      'Send a short Thursday afternoon WhatsApp Status with the weekend menu.',
      'Ask customers to reply with their pickup time and loaf count.',
      'Keep reserved bags labeled on a dedicated pickup shelf on Saturday morning.',
    ],
    whyItWorks: 'Guarantees weekend sales upfront and builds a habit for repeat local customers.',
    saved: false,
  },
];

export const DEFAULT_CUSTOMERS: CustomerPersona[] = [
  {
    id: 'cust-1',
    segmentName: 'Morning Commuters & Remote Workers',
    ageAndRole: 'Adults 25–45 working nearby or from home',
    whatTheyCareAbout: 'Fast friendly service, reliable quality coffee, and a fresh morning treat.',
    whereToReach: 'Instagram Stories, Google Maps local searches, sidewalk chalkboard sign',
    bestMessage: 'Fresh coffee and warm pastries ready in under 3 minutes on your morning walk.',
    bestTime: 'Weekdays 7:00 AM – 9:30 AM',
  },
  {
    id: 'cust-2',
    segmentName: 'Neighborhood Weekend Families',
    ageAndRole: 'Parents & households within 15 minutes walking/driving',
    whatTheyCareAbout: 'Wholesome ingredients, shareable boxes, and a welcoming weekend ritual.',
    whereToReach: 'WhatsApp community updates, Facebook neighborhood groups',
    bestMessage: 'Start Saturday morning together with a warm 4-pack croissant box and fresh sourdough.',
    bestTime: 'Friday afternoons & Saturday mornings',
  },
];

export const DEFAULT_OFFERS: OfferItem[] = [
  {
    id: 'offer-1',
    title: 'First-Visit Welcome Treat',
    discountType: '10% Off First Order',
    promoCode: 'SUNBEAM10',
    validFor: 'New neighborhood customers',
    description: 'Welcome first-time visitors with 10% off their first bakery or coffee purchase.',
    promoPostText: 'New to Maple Street? Mention code SUNBEAM10 at the counter this week for 10% off your first pastry or coffee!',
    active: true,
    redemptions: 14,
  },
  {
    id: 'offer-2',
    title: 'Afternoon Bread & Jam Bundle',
    discountType: '$2 Off Bundle',
    promoCode: 'AFTERNOON2',
    validFor: 'Daily after 1:30 PM',
    description: 'Save $2 when pairing a Country Sourdough Loaf with any coffee drink in the afternoon.',
    promoPostText: 'Afternoon pick-me-up: grab a fresh Country Sourdough Loaf + coffee after 1:30 PM and save $2 with code AFTERNOON2.',
    active: true,
    redemptions: 9,
  },
];

export const DEFAULT_ANALYTICS: AnalyticsState = {
  totalReach: 1840,
  profileViews: 412,
  customerInquiries: 68,
  offerRedemptions: 23,
  weeklyData: [
    { label: 'Week 1', reach: 310, inquiries: 11, posts: 2 },
    { label: 'Week 2', reach: 420, inquiries: 15, posts: 3 },
    { label: 'Week 3', reach: 515, inquiries: 19, posts: 4 },
    { label: 'Week 4', reach: 595, inquiries: 23, posts: 5 },
  ],
  channelBreakdown: [
    { channel: 'Instagram', sharePercent: 44, inquiries: 30 },
    { channel: 'Google Business', sharePercent: 28, inquiries: 19 },
    { channel: 'WhatsApp Status', sharePercent: 18, inquiries: 12 },
    { channel: 'Facebook', sharePercent: 10, inquiries: 7 },
  ],
};

export const DEFAULT_IMPROVEMENTS: ImprovementTip[] = [
  {
    id: 'imp-1',
    title: 'Add a Mid-Week Slow-Hour Offer',
    priority: 'High',
    area: 'Offers',
    actionStep: 'Create a Tuesday–Wednesday 2 PM to 4 PM coffee + pastry bundle to bring in customers during quieter afternoon hours.',
    expectedImpact: 'Lifts slow-period foot traffic by turning casual walkers into afternoon regulars.',
    targetTab: 'offers',
    completed: false,
  },
  {
    id: 'imp-2',
    title: 'Post Your Top Seller Twice This Week',
    priority: 'High',
    area: 'Social Posts',
    actionStep: 'Generate a WhatsApp Status and Google Business update featuring your Morning Butter Croissant Box with pricing.',
    expectedImpact: 'Reminds local shoppers what is available right now and drives direct pre-orders.',
    targetTab: 'content',
    completed: false,
  },
  {
    id: 'imp-3',
    title: 'List 2 More Everyday Items in Your Catalog',
    priority: 'Medium',
    area: 'Products',
    actionStep: 'Add seasonal drinks or gift items to your product list so AI captions can highlight variety.',
    expectedImpact: 'Gives repeat customers fresh reasons to visit throughout the week.',
    targetTab: 'products',
    completed: false,
  },
];

export const SHOP_PRESETS: Array<{ label: string; profile: BusinessProfile; products: Product[] }> = [
  {
    label: 'Neighborhood Bakery',
    profile: DEFAULT_PROFILE,
    products: DEFAULT_PRODUCTS,
  },
  {
    label: 'Clothing Boutique',
    profile: {
      name: 'Linen & Loom Studio',
      category: 'Independent Clothing Boutique',
      location: 'Oak Avenue, Midtown',
      tone: 'Local & Cozy',
      description: 'Curated everyday womenswear, breathable linen shirts, and handmade accessories with personal styling help.',
      hours: 'Mon–Sat, 10:00 AM – 7:00 PM',
      contactOrLink: 'Visit Oak Ave or message @linenandloom',
    },
    products: [
      {
        id: 'boutique-1',
        name: 'Relaxed Linen Button-Down',
        price: 58.0,
        unit: 'piece',
        category: 'Apparel',
        description: 'Soft washed-linen shirt in sand, sage, and ivory. Breathable for workdays or weekend outings.',
        featured: true,
        createdAt: '2026-12-01',
      },
      {
        id: 'boutique-2',
        name: 'Handwoven Market Tote',
        price: 34.0,
        unit: 'bag',
        category: 'Accessories',
        description: 'Sturdy cotton-canvas carryall with wide shoulder straps and an interior zip pocket.',
        featured: false,
        createdAt: '2026-12-02',
      },
    ],
  },
  {
    label: 'Hair & Beauty Salon',
    profile: {
      name: 'Glowbar Hair & Skin',
      category: 'Beauty Salon & Wellness',
      location: 'Cedar Plaza, Suite 4',
      tone: 'Friendly & Warm',
      description: 'Friendly neighborhood hair studio offering precision cuts, natural color glosses, and relaxing express facials.',
      hours: 'Tue–Sat, 9:30 AM – 6:30 PM',
      contactOrLink: 'Call or text (555) 890-4122 to book',
    },
    products: [
      {
        id: 'salon-1',
        name: 'Wash, Cut & Blowout',
        price: 55.0,
        unit: 'session',
        category: 'Hair Services',
        description: 'Consultation, relaxing scalp massage wash, tailored haircut, and smooth blowout finish.',
        featured: true,
        createdAt: '2026-12-01',
      },
      {
        id: 'salon-2',
        name: '30-Minute Express Glow Facial',
        price: 45.0,
        unit: 'session',
        category: 'Skincare',
        description: 'Gentle exfoliation, hydrating mask, and facial massage designed for busy lunch breaks.',
        featured: false,
        createdAt: '2026-12-03',
      },
    ],
  },
];
