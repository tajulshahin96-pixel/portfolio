export interface PackageItem {
  id: string;
  category?: "website" | "marketing" | "seo";
  name: string;
  price: string;
  period: string;
  badge?: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export interface CaseStudyItem {
  id: string;
  title: string;
  category: string;
  description: string;
  client?: string;
  liveLink?: string;
  fullDetails?: string;
  period?: string;
  problem?: string;
  strategy?: string;
  execution?: string[];
  result?: string;
  deliverables?: string[];
  image: string;
  metric1: { label: string; value: string };
  metric2: { label: string; value: string };
}

export interface ProfileConfig {
  name: string;
  title: string;
  tagline: string;
  headline: string;
  subhead: string;
  phone: string;
  email: string;
  location: string;
  adSpend: string;
  experienceYears: string;
  projectsCount: string;
  satisfactionRate: string;
  averageRoas: string;
}

export interface SiteContent {
  profile: ProfileConfig;
  packages: PackageItem[];
  caseStudies: CaseStudyItem[];
}

export interface LeadMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  service?: string;
  budget?: string;
  message: string;
  subject?: string;
  createdAt: string;
  read: boolean;
  replied?: boolean;
}

export const defaultSiteContent: SiteContent = {
  profile: {
    name: "Tazul Shahin",
    title: "Digital Marketing & Performance Growth Specialist",
    tagline: "Helping Bangladesh & Global Businesses Scale Profitably",
    headline: "Scaling Businesses With High-Converting Ads & Complete Sales Funnels.",
    subhead: "I help e-commerce, f-commerce, and business owners in Bangladesh generate predictable orders and qualified leads through structured Meta & Google Ads, scroll-stopping video creatives, fast order-form landing pages, and bulletproof CAPI pixel tracking.",
    phone: "+8801629105607",
    email: "tajulshahin96@gmail.com",
    location: "Dhaka, Bangladesh",
    adSpend: "$1M+",
    experienceYears: "5+ Yrs",
    projectsCount: "100+",
    satisfactionRate: "98%",
    averageRoas: "4.2x",
  },
  packages: [
    {
      id: "web-landing",
      category: "website",
      name: "Landing Page Starter",
      price: "$200",
      period: "one-time",
      badge: "One-Time Payment",
      description: "Essential launchpad for emerging Facebook pages and stores needing a fast COD landing page that turns clicks into orders.",
      features: [
        "1 High-Converting Landing Page",
        "Cash on Delivery (COD) Order Form",
        "Mobile-First, High-Speed Design",
        "Meta Pixel + Server-Side CAPI Setup",
        "Domain Verification",
        "1-on-1 Handoff & Launch Support"
      ],
      popular: false
    },
    {
      id: "web-business",
      category: "website",
      name: "Professional Business Website",
      price: "$467",
      period: "one-time",
      badge: "One-Time Payment",
      description: "A complete professional website for your business \u2014 fast, premium and built to convert visitors into customers.",
      features: [
        "Everything in Landing Page Starter, plus:",
        "Complete Professional Business Website (Multi-Page)",
        "Custom Design Matched to Your Brand",
        "Contact, WhatsApp & Lead Forms",
        "Google Analytics (GA4) + GTM Tracking",
        "Basic On-Page SEO Setup",
        "Ad Account & BM Health Check"
      ],
      popular: true
    },
    {
      id: "web-ecommerce",
      category: "website",
      name: "Advanced E-Commerce Solution",
      price: "$667",
      period: "one-time",
      badge: "One-Time Payment",
      description: "Advanced online store with custom sales funnels for scaling brands that need more than a basic shop.",
      features: [
        "Everything in Professional Business Website, plus:",
        "Full E-Commerce Store with Product Catalog",
        "COD Checkout + Online Payment Options",
        "Cart Recovery & Order Confirmation Automation",
        "Dynamic Product Retargeting (DPA) Setup",
        "Return (RTO) Reduction System",
        "Advanced CAPI + GTM + GA4 Tracking"
      ],
      popular: false
    },
    {
      id: "web-enterprise",
      category: "website",
      name: "Enterprise & Custom Web Application",
      price: "$1,000",
      period: "one-time",
      badge: "One-Time Payment",
      description: "Fully custom web application built around your exact business process, integrations and scale requirements.",
      features: [
        "Everything in Advanced E-Commerce, plus:",
        "Fully Custom Web Application / Portal",
        "Custom Dashboards & Business Logic",
        "Third-Party API & Tool Integrations",
        "Advanced Automation Workflows",
        "Priority Support & Team Training"
      ],
      popular: false
    },
    {
      id: "ads-standard",
      category: "marketing",
      name: "Standard Ads Management",
      price: "Based on Ad Spend",
      period: "",
      badge: "Monthly Service",
      description: "Pricing is based on your actual advertising spend. You pay according to the applicable USD exchange rate \u2014 no fixed monthly management fee.",
      features: [
        "Facebook & Instagram Ads Management",
        "Campaign Setup & Daily Optimization",
        "Sales & Conversion Tracking",
        "Monthly Performance Reporting",
        "Advertising Budget Is Separate"
      ],
      popular: false
    },
    {
      id: "ads-premium",
      category: "marketing",
      name: "Premium Complete Marketing Management",
      price: "$167",
      period: "/ month",
      badge: "Monthly Service",
      description: "Complete done-for-you marketing management \u2014 ads, customer inquiries, order confirmation and follow-up handled for you.",
      features: [
        "Facebook & Instagram Ads Management",
        "Messenger Customer Inquiry Management",
        "Website Order Monitoring",
        "Customer Order Confirmation",
        "Lead & Customer Follow-Up",
        "Sales & Conversion Tracking",
        "Campaign Optimization",
        "Monthly Performance Reporting"
      ],
      popular: true
    },
    {
      id: "seo-complete",
      category: "seo",
      name: "Complete SEO Growth & Optimization",
      price: "$250",
      period: "/ month",
      badge: "Monthly Service",
      description: "Complete monthly SEO service to grow your Google visibility, traffic and sales month after month.",
      features: [
        "Complete Website SEO Audit",
        "Technical SEO Optimization",
        "Keyword Research & Strategy",
        "On-Page SEO",
        "Website Structure & Internal Linking",
        "Google Search Console Monitoring",
        "Google Analytics Monitoring",
        "Content SEO Strategy",
        "Search Visibility Monitoring",
        "Monthly SEO Performance Report"
      ],
      popular: false
    }
  ],
  caseStudies: [
    {
      id: "fashion-door-meta-ads-roas",
      title: "Fashion Door: 6.17x ROAS From Focused Meta Sales Campaigns",
      category: "Fashion E-Commerce",
      client: "Fashion Door, Bangladesh",
      period: "October 2026",
      description: "Two purchase-focused Meta sales campaigns returned 6.17x and 5.49x ROAS on modest test budgets — proof that clear offers and purchase optimisation beat simply buying clicks.",
      fullDetails: "Fashion Door needed profitable orders, not vanity traffic. Instead of optimising for clicks or add-to-cart actions, the campaigns were structured around the Purchase event so Meta could learn from real buyers. Two separate sales campaigns in October 2026 delivered 27 purchases at 6.17x ROAS on $44.41 spend, and 13 purchases at 5.49x ROAS on $17.12 spend.",
      problem: "Fashion pages in Bangladesh compete in crowded feeds where cheap clicks rarely become orders. The challenge was to spend a small test budget only on people likely to buy, and to prove profitability before scaling.",
      strategy: "Optimise for purchases, not clicks. Keep the offer and price clear in the ad, send shoppers to a simple buying path, and judge every campaign on ROAS and cost per purchase — not reach.",
      execution: [
        "Purchase-event Sales campaigns instead of traffic or engagement optimisation",
        "Clear price-led ad messaging so clicks came from buyers, not browsers",
        "Small controlled test budgets ($44.41 and $17.12) to validate before scaling",
        "Results reviewed on ROAS and purchases, campaign by campaign",
      ],
      result: "Campaign one: 6.17x ROAS, 27 purchases, $44.41 spend. Campaign two: 5.49x ROAS, 13 purchases, $17.12 spend. Both ran in October 2026 and are recorded in the ad account — real numbers, no estimates.",
      deliverables: ["Meta Ads Sales Campaigns", "Purchase-Event Optimisation", "Offer & Price-Led Ad Copy", "Budget Testing & ROAS Review"],
      image: "/images/case_fashion.jpg",
      metric1: { label: "Campaign ROAS", value: "6.17x" },
      metric2: { label: "Purchases", value: "27" }
    },
    {
      id: "limelight-studio-preset-sales",
      title: "Limelight Studio: Selling Lightroom Presets With a Website Funnel",
      category: "Digital Product Sales",
      client: "Limelight Studio, Dhaka",
      liveLink: "https://limelightstudio.studio/presets.html",
      period: "December 2026",
      description: "A wedding photography studio's digital preset packs sold through its own website: 3.24x ROAS on website sales, plus 577 Messenger conversations from engagement campaigns.",
      fullDetails: "Limelight Studio sells Lightroom preset packs for wedding photographers through limelightstudio.studio. The first website campaign optimised for Add to Cart, which brought cart-adders instead of buyers. The funnel was rebuilt around the Purchase event with warm retargeting audiences (video viewers and engaged followers) and a cold audience of Bangladesh wedding and event photographers. The website sales campaign recorded 3.24x ROAS with 9 purchases on $12.95 spend and 39,097 impressions, while engagement campaigns started 577 Messenger conversations from 56,450 impressions.",
      problem: "The original campaign optimised for Add to Cart, so Meta found people who add to cart but do not pay. Checkout drop-off was the biggest leak, and the studio needed real preset sales, not just interest.",
      strategy: "Fix the optimisation event first: rebuild as a Purchase-event Sales campaign. Combine warm custom audiences and lookalikes for retargeting, target cold wedding/event photographers by interest, and show clear prices (৳499 packs, ৳699 bundle) in the cold ad so clicks come from people ready to buy.",
      execution: [
        "Diagnosed Add to Cart optimisation as the root cause of weak sales",
        "Rebuilt the campaign around the Purchase event with website tracking",
        "Warm retargeting: video viewers, engaged followers and 1% lookalikes",
        "Cold targeting: Bangladesh wedding/event photographers (Lightroom, Photoshop, wedding photography interests)",
        "Price-led ad copy for cold audiences; premium caption for warm audiences",
        "Checkout friction audit with a problem-and-solution fix list for the developer",
      ],
      result: "Website sales campaign: 3.24x ROAS, 9 purchases, $12.95 spend, 39,097 impressions (December 2026). Engagement campaigns: 577 Messenger conversations started, 56,450 impressions. The next step is easing checkout payment so more of that demand converts.",
      deliverables: ["Website Sales Funnel", "Purchase-Event Campaign Rebuild", "Retargeting & Lookalike Audiences", "Cold Photographer Targeting", "Checkout Friction Audit"],
      image: "/images/case_b2b.jpg",
      metric1: { label: "Website Sales ROAS", value: "3.24x" },
      metric2: { label: "Conversations", value: "577" }
    },
    {
      id: "baho-bai-messenger-conversations",
      title: "BAHO BAI: 1,859 Messenger Conversations From Engagement Ads",
      category: "Messenger Lead Generation",
      client: "BAHO BAI, Bangladesh",
      period: "October–November 2026",
      description: "An engagement campaign built to start conversations at scale: 1,859 Messenger conversations and 185,417 impressions across October–November 2026.",
      fullDetails: "For businesses that sell through Messenger, the conversation is the storefront. BAHO BAI's engagement campaign was built to start qualified chats rather than chase cheap reach. Across October–November 2026 it generated 1,859 messaging conversations from 185,417 impressions, giving the sales team a steady flow of interested customers to convert.",
      problem: "Many Bangladesh businesses close sales in Messenger, but inconsistent inquiry flow makes revenue unpredictable. The goal was a dependable stream of conversations from genuinely interested people.",
      strategy: "Run engagement campaigns optimised for messaging conversations, with creative that invites a reply and targeting matched to the buyer. Measure success in conversations started, not likes.",
      execution: [
        "Engagement campaign optimised for messaging conversations",
        "Creative and copy written to prompt Messenger replies",
        "Sustained delivery across October–November 2026",
        "Performance judged on conversations and impressions",
      ],
      result: "1,859 Messenger conversations started and 185,417 impressions in October–November 2026 — a reliable inquiry pipeline the team could follow up and convert.",
      deliverables: ["Meta Engagement Campaigns", "Messenger Conversation Optimisation", "Ad Creative & Copy", "Campaign Monitoring"],
      image: "/images/case_fashion.jpg",
      metric1: { label: "Conversations", value: "1,859" },
      metric2: { label: "Impressions", value: "185,417" }
    },
    {
      id: "nourin-fashion-zone-orders",
      title: "Nourin Fashion Zone: Conversations That Turn Into Orders",
      category: "Fashion E-Commerce",
      client: "Nourin Fashion Zone, Dhaka",
      period: "November 2026",
      description: "Fashion campaigns combining Messenger inquiries with tracked purchases: 161 conversations, 13 tracked purchases and 25,366 impressions in November 2026.",
      fullDetails: "Nourin Fashion Zone sells through both Messenger and tracked website orders. Campaigns were managed to bring in conversations while keeping purchase tracking in place, so results could be judged on orders as well as inquiries. In November 2026 the campaigns recorded 161 messaging conversations, 13 tracked purchases and 25,366 impressions.",
      problem: "Fashion sellers often get inquiries that never become orders, and without purchase tracking it is impossible to know which ads actually sell. The brand needed both conversation volume and measurable orders.",
      strategy: "Combine conversation-driving campaigns with purchase tracking, keep creative and offers fresh for a fashion audience, and review results on conversations plus tracked purchases together.",
      execution: [
        "Meta campaigns for Messenger conversations and sales",
        "Purchase tracking kept in place to measure real orders",
        "Fashion-focused creative and offer messaging",
        "Ongoing campaign monitoring and optimisation",
      ],
      result: "161 Messenger conversations, 13 tracked purchases and 25,366 impressions in November 2026 — measurable demand the brand could follow up through Messenger and order confirmation.",
      deliverables: ["Meta Ads Management", "Messenger Inquiry Campaigns", "Purchase Tracking", "Campaign Optimisation"],
      image: "/images/case_b2b.jpg",
      metric1: { label: "Conversations", value: "161" },
      metric2: { label: "Tracked Purchases", value: "13" }
    }
  ]
};

// Older CMS content may still reference the previous generated case-study
// artwork. Map those paths to the current photography so every surface
// (homepage, case studies, admin previews) shows the realistic images.
const CASE_IMAGE_REMAP: Record<string, string> = {
  "/images/case_ecommerce.png": "/images/case_fashion.jpg",
  "/images/case_saas.png": "/images/case_b2b.jpg",
  "/images/case_app.png": "/images/case_fitness.jpg",
};

export function resolveCaseImage(src: string): string {
  return CASE_IMAGE_REMAP[src] ?? src;
}
