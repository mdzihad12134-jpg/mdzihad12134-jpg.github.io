export type ProjectCategory = 'All' | 'Social Media' | 'Ad Campaigns' | 'Branding' | 'Thumbnails';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  client: string;
  role: string;
  duration: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  metrics: ProjectMetric[];
  image: string;
  liveUrl: string;
  span: 'wide' | 'normal' | 'half';
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  ctaLabel: string;
}

export interface Collaborator {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  image: string;
  featured?: boolean;
}

export interface FeedbackItem {
  id: string;
  tag: string;
  quote: string;
  author: string;
  company: string;
  rating: number;
}

export interface MetricItem {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

/**
 * ✏️ EDIT YOUR PERSONAL INFO & PROJECTS HERE
 * Synced directly with Jihadul Islam's public Behance profile:
 * https://www.behance.net/Jihadulislam2190
 */
export const siteConfig = {
  brandName: 'Jihadul Islam',
  monogram: 'JI',
  watermarkText: 'JIHADUL',
  ownerName: 'Jihadul Islam',
  ownerRole: 'Visual & Graphic Designer at DECENT',
  currentCompany: 'DECENT',
  availability: 'Available for Freelance · Currently at DECENT',
  heroHeadlineLine1: 'Visual Designs & Campaigns',
  heroHeadlineLine2: 'That Make Brands Stand Out',
  heroSubtitle:
    'I’m Jihad, a Social Media and Visual Graphic Designer currently working at DECENT — turning simple briefs into clean, scroll-stopping ad creatives, product visuals, and brand campaigns.',
  location: 'Chittagong, Bangladesh · Working Worldwide',
  email: 'hello@jihadulislam.com',
  phone: '+880 1307-877671',
  whatsappUrl: 'https://wa.me/8801307877671',
  behanceUrl: 'https://www.behance.net/Jihadulislam2190',
  avatarImage: '/images/jihadul-blue.jpg',
  heroFloatLeft: 'Ad Campaigns',
  heroFloatRight: 'Social Media',
  socials: [
    { label: 'Behance', href: 'https://www.behance.net/Jihadulislam2190' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jihadulislam2190/' },
    { label: 'Instagram', href: 'https://www.instagram.com/jihadulislam.2190/' },
    { label: 'Facebook', href: 'https://www.facebook.com/Jihadulislam.2190' },
    { label: 'WhatsApp', href: 'https://wa.me/8801307877671' },
  ],
  aboutTagline: 'Currently designing at DECENT · Adobe Photoshop & Illustrator.',
  aboutParagraph:
    'I’m Jihad, a Social Media and Visual Graphic Designer with experience in graphic design since 2024, currently working at DECENT. I create social media posts, promotional designs, ad creatives, product visuals, and campaign designs focused on layout, typography, color, and detail.',
};

export const skills: string[] = [
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Social Media Design',
  'Ad & Campaign Creatives',
  'Product Visuals',
  'Photo Manipulation',
  'Bangla & English Typography',
  'YouTube Thumbnails',
];

export const marqueeItems: string[] = [
  'AD CAMPAIGNS',
  'SOCIAL MEDIA DESIGN',
  'BRAND VISUALS',
  'PHOTO MANIPULATION',
  'PRODUCT SHOWCASES',
  'YOUTUBE THUMBNAILS',
  'BANGLA TYPOGRAPHY',
  'DECENT CREATIVE',
];

export const metrics: MetricItem[] = [
  { value: 14, suffix: '+', label: 'Behance Projects', detail: 'Published visual campaigns' },
  { value: 1153, suffix: '', label: 'Project Views', detail: 'Organic views on Behance' },
  { value: 45, suffix: '+', label: 'Appreciations', detail: 'Community likes & saves' },
  { value: 2, suffix: '+', label: 'Years Experience', detail: 'Designing since 2024' },
];

export const categories: ProjectCategory[] = [
  'All',
  'Ad Campaigns',
  'Social Media',
  'Branding',
  'Thumbnails',
];

export const projects: Project[] = [
  {
    id: 'anker-soundcore',
    index: '01',
    title: 'Anker Soundcore Liberty 5',
    subtitle: 'Minimal dark-studio earbuds product campaign with crisp lighting & typographic hierarchy.',
    category: 'Branding',
    year: '2025',
    client: 'Anker Soundcore Concept',
    role: 'Product Visuals & Ad Design',
    duration: '1 Week',
    summary:
      'A sleek monochrome product showcase series emphasizing Dolby Audio, Adaptive ANC 3.0, and premium matte-metal product framing for social advertising.',
    challenge:
      'Flagship audio gear demands uncluttered luxury framing that feels elevated in fast-scrolling mobile social feeds.',
    solution:
      'Built dramatic pedestal compositions, subtle chrome reflections, and razor-sharp callout badges highlighting key sound features at a glance.',
    deliverables: ['Product Visuals', 'Social Carousel', 'Ad Creatives', 'Photoshop Retouching'],
    metrics: [
      { label: 'Creative Fields', value: 'Branding' },
      { label: 'Primary Tool', value: 'Photoshop' },
      { label: 'Platform', value: 'Behance' },
    ],
    image: '/images/behance/anker-earbuds.png',
    liveUrl: 'https://www.behance.net/Jihadulislam2190',
    span: 'wide',
    featured: true,
  },
  {
    id: 'tech-gadget-retail',
    index: '02',
    title: 'Tech & Gadget Retail Campaign',
    subtitle: 'High-impact promotional web & social campaign creatives for DECENT.',
    category: 'Ad Campaigns',
    year: '2026',
    client: 'DECENT',
    role: 'Lead Campaign Designer',
    duration: '2 Weeks',
    summary:
      'Multi-creative retail campaign covering trade-in bonuses, 0% EMI financing, Honor 600 launch posts, and store highlight banners.',
    challenge:
      'Retail gadget ads often look cluttered and discount-heavy, diluting brand trust for premium flagship smartphones.',
    solution:
      'Crafted airy light-studio compositions, consistent bottom store strips, bold italic headlines, and crisp product cutouts for instant readability.',
    deliverables: ['Ad Creatives', 'Web Banners', 'Product Cutouts', 'Offer Typography'],
    metrics: [
      { label: 'Creative Fields', value: 'Ads / Web' },
      { label: 'Brand', value: 'DECENT' },
      { label: 'Series', value: '4+ Visuals' },
    ],
    image: '/images/behance/tech-gadget.png',
    liveUrl: 'https://www.behance.net/Jihadulislam2190',
    span: 'normal',
    featured: true,
  },
  {
    id: 'shell-motor-oil',
    index: '03',
    title: 'Shell Motor Oil Campaign',
    subtitle: 'Energetic photo-manipulation & poster series for Shell Advance & Helix Ultra.',
    category: 'Ad Campaigns',
    year: '2026',
    client: 'Shell Advance (Concept)',
    role: 'Visual Manipulation & Poster',
    duration: '1 Week',
    summary:
      'Dramatic social ad visuals combining fiery energy arcs, mountain backdrops, highway light trails, and bold conversion-focused call-to-actions.',
    challenge:
      'Automotive lubricant ads need emotional punch and visual motion to stand apart in crowded Facebook feeds.',
    solution:
      'Used dynamic contrast lighting, golden rim glows, crisp engine compositing, and unmistakable red-and-yellow brand anchoring.',
    deliverables: ['Photo Manipulation', 'Poster Design', 'Social Ads', 'Color Grading'],
    metrics: [
      { label: 'Style', value: 'Manipulation' },
      { label: 'Focus', value: 'Poster / Ads' },
      { label: 'Tools', value: 'PS & AI' },
    ],
    image: '/images/behance/shell-oil.jpg',
    liveUrl: 'https://www.behance.net/Jihadulislam2190',
    span: 'normal',
    featured: true,
  },
  {
    id: 'hero-motorcycle',
    index: '04',
    title: 'Hero Motorcycle Ad Campaign',
    subtitle: 'Full Bangla typography & social media advertising campaign for Sawari Hero.',
    category: 'Social Media',
    year: '2025',
    client: 'Sawari · Hero',
    role: 'Social Media Designer',
    duration: '2 Weeks',
    summary:
      'Localized social campaign across Xtreme 125R, Thriller, Splendor, and scooters — pairing custom Bangla display lettering with dynamic rider imagery.',
    challenge:
      'Each motorcycle model targeted a distinct rider audience — from daily commuters to youth sport riders — while needing one unified showroom look.',
    solution:
      'Balanced expressive Bangla headlines, crisp bike spec icons, consistent header branding, and energetic sky-and-road backdrops.',
    deliverables: ['Bangla Typography', 'Social Posts', 'Product Ads', 'Campaign System'],
    metrics: [
      { label: 'Language', value: 'Bangla' },
      { label: 'Category', value: 'Automotive' },
      { label: 'Grid Size', value: '8+ Designs' },
    ],
    image: '/images/behance/hero-motorcycle.jpg',
    liveUrl: 'https://www.behance.net/Jihadulislam2190',
    span: 'wide',
  },
  {
    id: 'smartphone-decent',
    index: '05',
    title: 'Smartphone Ad Campaign | DECENT',
    subtitle: 'Scroll-stopping smartphone launch & promotional social creatives.',
    category: 'Branding',
    year: '2025',
    client: 'DECENT',
    role: 'Visual & Brand Designer',
    duration: '1 Week',
    summary:
      'Cohesive mobile device campaign emphasizing sleek hardware silhouettes, clean negative space, and sharp brand consistency across posts.',
    challenge:
      'Maintain a premium, recognizable storefront aesthetic across frequent new phone launches and seasonal offers.',
    solution:
      'Designed reusable typographic layouts, balanced lighting gradients, and crisp device shadow grounding for fast turnaround.',
    deliverables: ['Brand Visuals', 'Launch Posts', 'Layout Grid', 'Retouching'],
    metrics: [
      { label: 'Creative Fields', value: 'Branding' },
      { label: 'Brand', value: 'DECENT' },
      { label: 'Format', value: 'Social Set' },
    ],
    image: '/images/behance/smartphone-decent.png',
    liveUrl: 'https://www.behance.net/Jihadulislam2190',
    span: 'half',
  },
  {
    id: 'creative-branding-campaign',
    index: '06',
    title: 'Creative Branding & Social Campaign',
    subtitle: 'Expressive visualization & cohesive social media identity series.',
    category: 'Branding',
    year: '2025',
    client: 'Featured Portfolio Series',
    role: 'Graphic Designer',
    duration: '1 Week',
    summary:
      'An exploration of strong color blocking, structured visual storytelling, and crisp product placement across social touchpoints.',
    challenge:
      'Bring together varied promotional messages under one confident, scroll-worthy brand aesthetic.',
    solution:
      'Anchored every frame with disciplined margin grids, purposeful accent colors, and clean visual focal points.',
    deliverables: ['Campaign Direction', 'Visualization', 'Social Graphics', 'Color System'],
    metrics: [
      { label: 'Creative Fields', value: 'Branding' },
      { label: 'Output', value: 'Visual Series' },
      { label: 'Platform', value: 'Behance' },
    ],
    image: '/images/behance/creative-branding.jpg',
    liveUrl: 'https://www.behance.net/Jihadulislam2190',
    span: 'half',
  },
  {
    id: 'social-collection-2025',
    index: '07',
    title: 'Social Media Collection | 2025',
    subtitle: 'Curated showcase of product ads, offers & brand engagement posts from 2025.',
    category: 'Social Media',
    year: '2025',
    client: 'Selected Clients',
    role: 'Social Media Designer',
    duration: 'Ongoing',
    summary:
      'A curated lookbook highlighting the strongest commercial social posts, seasonal campaigns, and product designs delivered throughout 2025.',
    challenge:
      'Adapt seamlessly across diverse industries while keeping typography, lighting, and hierarchy consistently refined.',
    solution:
      'Tailored color mood and visual pacing specifically to each brand’s voice and target audience.',
    deliverables: ['Social Media Posts', 'Promo Banners', 'Product Ads', 'Typography'],
    metrics: [
      { label: 'Year', value: '2025' },
      { label: 'Collection', value: 'Multi-Brand' },
      { label: 'Focus', value: 'Social Ads' },
    ],
    image: '/images/behance/social-collection-2025.jpg',
    liveUrl: 'https://www.behance.net/Jihadulislam2190',
    span: 'half',
  },
  {
    id: 'dates-social-post',
    index: '08',
    title: 'Dates Social Media Post Design',
    subtitle: 'Warm food & product promotional post crafted for appetite appeal.',
    category: 'Social Media',
    year: '2025',
    client: 'Food & Retail Brand',
    role: 'Graphic Designer',
    duration: '3 Days',
    summary:
      'Richly lit e-commerce social post elevating natural dates packaging with warm tones, clean badges, and refined typography.',
    challenge:
      'Make everyday food products look gift-worthy and trustworthy in online social marketplaces.',
    solution:
      'Paired rich organic textures and warm highlights with uncluttered promotional copy and crisp shadows.',
    deliverables: ['Product Post', 'Color Grading', 'Social Ready', 'Packaging Focus'],
    metrics: [
      { label: 'Category', value: 'Food / FMCG' },
      { label: 'Style', value: 'Warm Studio' },
      { label: 'Tool', value: 'Photoshop' },
    ],
    image: '/images/behance/dates-post.jpg',
    liveUrl: 'https://www.behance.net/Jihadulislam2190',
    span: 'half',
  },
  {
    id: 'podcast-thumbnail',
    index: '09',
    title: 'Podcast Thumbnail Design',
    subtitle: 'High-contrast expressive thumbnail crafted for maximum click-through rate.',
    category: 'Thumbnails',
    year: '2024',
    client: 'Creator Studio',
    role: 'Thumbnail Designer',
    duration: '2 Days',
    summary:
      'Focused portrait retouching, punchy focal separation, and bold readable typography designed to grab attention even at mobile sizes.',
    challenge:
      'Podcast feeds are saturated — thumbnails must communicate topic tension and speaker credibility within half a second.',
    solution:
      'Combined expressive rim lighting, clean background depth separation, and tight high-contrast type hierarchy.',
    deliverables: ['Podcast Cover', 'Portrait Retouch', 'Typography', 'Mobile CTR Check'],
    metrics: [
      { label: 'Format', value: '16:9 / Cover' },
      { label: 'Goal', value: 'High CTR' },
      { label: 'Tool', value: 'Photoshop' },
    ],
    image: '/images/behance/podcast-thumb.jpg',
    liveUrl: 'https://www.behance.net/Jihadulislam2190',
    span: 'half',
  },
  {
    id: 'youtube-thumbnail',
    index: '10',
    title: 'YouTube Thumbnail Design',
    subtitle: 'Bold creator thumbnail collection optimized for mobile visibility.',
    category: 'Thumbnails',
    year: '2024',
    client: 'YouTube Creators',
    role: 'Thumbnail Designer',
    duration: 'Ongoing',
    summary:
      'Dynamic composition experiments combining clean cutouts, dramatic highlights, and direct visual hooks built for YouTube browse feeds.',
    challenge:
      'Keep thumbnails clean and instantly scannable without relying on noisy clutter.',
    solution:
      'Prioritized a single focal emotion, strong foreground-background contrast, and 3-word visual hooks.',
    deliverables: ['YouTube Thumbnails', 'Color Pop', 'Subject Cutouts', 'Typography'],
    metrics: [
      { label: 'Platform', value: 'YouTube' },
      { label: 'Format', value: '1280×720' },
      { label: 'Tool', value: 'Photoshop' },
    ],
    image: '/images/behance/youtube-thumb.jpg',
    liveUrl: 'https://www.behance.net/Jihadulislam2190',
    span: 'half',
  },
];

export const services: ServiceItem[] = [
  {
    id: 'social-media-design',
    index: '01',
    title: 'Social Media Design',
    shortDesc: 'Clean, engaging posts, carousels, and grid campaigns designed to fit your brand voice.',
    fullDesc:
      'I turn simple briefs into scroll-stopping social media posts, promotional visuals, and cohesive feed systems. Every layout balances typography, color, and spacing so your brand looks sharp on Facebook, Instagram, and LinkedIn.',
    deliverables: ['Social Posts', 'Carousel Series', 'Promo Creatives', 'Bangla & English'],
    ctaLabel: 'Start a project',
  },
  {
    id: 'ad-campaigns',
    index: '02',
    title: 'Ad & Campaign Creatives',
    shortDesc: 'High-impact advertising posters and launch campaigns engineered to capture clicks.',
    fullDesc:
      'From product launches and EMI offers to festive sales and brand awareness drives, I craft high-converting campaign visuals with crystal-clear callouts and bold visual storytelling that stops the scroll.',
    deliverables: ['Facebook / IG Ads', 'Poster Design', 'Retail Campaigns', 'Offer Banners'],
    ctaLabel: 'Start a project',
  },
  {
    id: 'product-visuals',
    index: '03',
    title: 'Product Visuals & Branding',
    shortDesc: 'Polished studio product composites, photo manipulation, and brand lookbooks.',
    fullDesc:
      'Give everyday products a flagship feel. Using Adobe Photoshop and Illustrator, I craft custom studio lighting, reflections, dramatic photo manipulation, and clean brand presentation sets tailored to your niche.',
    deliverables: ['Photo Manipulation', 'Product Retouch', 'Brand Key Visuals', 'Packaging Shots'],
    ctaLabel: 'Start a project',
  },
  {
    id: 'thumbnails',
    index: '04',
    title: 'YouTube & Podcast Thumbnails',
    shortDesc: 'Bold, expressive thumbnails crafted for maximum readability and click-through rate.',
    fullDesc:
      'Creators win the click in less than a second. I design high-contrast thumbnails with crisp portrait retouching, strong focal depth, and punchy hooks that stand out even on small mobile screens.',
    deliverables: ['YouTube Thumbnails', 'Shorts Covers', 'Podcast Art', 'Portrait Glow'],
    ctaLabel: 'Start a project',
  },
];

export const feedbacks: FeedbackItem[] = [
  {
    id: 'fb-retail',
    tag: 'Retail & Gadgets',
    quote:
      'Sharp creative instincts and super quick turnaround. Every campaign visual looked clean, modern, and made our products stand out instantly.',
    author: 'Campaign Partner',
    company: 'Tech & Gadget Retail',
    rating: 5,
  },
  {
    id: 'fb-social',
    tag: 'Social Media Campaigns',
    quote:
      'Easy to brief and consistent with every single post. Typography, lighting, and brand colors always stayed aligned across our whole feed.',
    author: 'Brand Lead',
    company: 'Automotive & Lifestyle',
    rating: 5,
  },
  {
    id: 'fb-creator',
    tag: 'Thumbnails & Content',
    quote:
      'Bold, crisp thumbnails that stayed legible even on small mobile screens. Communication was effortless from first draft to final export.',
    author: 'Content Creator',
    company: 'YouTube & Podcast',
    rating: 5,
  },
];

export const collaborators: Collaborator[] = [
  {
    id: 'marcus-chen',
    name: 'Client Feedback',
    role: 'Retail & E-Commerce',
    company: 'Sample Review',
    quote:
      'Fast communication and sharp creative instincts. Our product campaign visuals looked cleaner and more premium than ever before.',
    image: '/images/portrait-client-2.jpg',
  },
  {
    id: 'jihadul-islam',
    name: 'Jihadul Islam',
    role: 'Visual Designer · DECENT',
    company: 'Chittagong, BD',
    quote:
      'I enjoy taking an idea or simple brief and turning it into a clean, engaging design that fits the brand — focusing on layout, typography, color, and detail.',
    image: '/images/jihadul-blue.jpg',
    featured: true,
  },
  {
    id: 'elena-rostova',
    name: 'Client Feedback',
    role: 'Brand & Social Campaigns',
    company: 'Sample Review',
    quote:
      'Every social post arrived print-sharp, on time, and aligned perfectly with our campaign goals. Always easy to work with.',
    image: '/images/portrait-client-1.jpg',
  },
];
