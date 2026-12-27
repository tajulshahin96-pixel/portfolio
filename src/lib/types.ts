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
      price: "$333",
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
      id: "case-1",
      title: "Fashion & Apparel Brand Scaling",
      category: "E-Commerce Fashion",
      client: "Anannya Fashion & Lifestyle, Dhaka",
      liveLink: "https://facebook.com",
      description: "Scaled sales with 6 scroll-stopping video creatives, built a fast 1-page checkout landing page, and integrated server-side CAPI tracking.",
      fullDetails: "The client was struggling with high customer acquisition costs and rising Facebook ad fatigue on their traditional FB page. We audited their Ad Account, rebuilt their pixel tracking with Meta Conversions API (CAPI), scripted and produced 6 user-generated video ads targeting Dhaka and divisional shoppers, and engineered a fast mobile-first order form that allowed customers to order in under 20 seconds with Cash on Delivery (COD). Within 60 days, daily orders scaled from 15 to 80+ while maintaining a 4.2x blended ROAS.",
      deliverables: [
        "Meta Ads Campaign Restructuring",
        "6 High-Converting UGC Video Creatives",
        "Fast 1-Page COD Order Landing Page",
        "Server-Side Meta CAPI Tracking Setup",
        "Daily Budget Optimization & Scaling"
      ],
      image: "/images/case_fashion.jpg",
      metric1: { label: "Revenue Growth", value: "+240%" },
      metric2: { label: "Blended ROAS", value: "4.2x" }
    },
    {
      id: "case-2",
      title: "B2B Service & SaaS Growth",
      category: "B2B Lead Generation",
      client: "LeadFlow Agency & Software",
      liveLink: "https://google.com",
      description: "Switched from broad keywords to high-intent Google Search ads paired with a 2-step qualification quiz that filters out spam clicks.",
      fullDetails: "The company was wasting over 65% of their ad spend on broad Google Ads clicks from students and irrelevant searchers. We implemented exact-match negative keyword filtering, restructured campaigns around high-intent decision maker queries, and built a dynamic 2-step qualification quiz that filtered out non-budget prospects before booking. Lead quality increased by 160% while reducing Cost-Per-Acquisition (CPA) by 60%.",
      deliverables: [
        "Google Search & Performance Max Setup",
        "2-Step Interactive Qualification Quiz",
        "Negative Keyword & Negative Audience Lists",
        "Server-Side Google Ads Conversion Tracking",
        "High-Converting Value Proposition Page"
      ],
      image: "/images/case_b2b.jpg",
      metric1: { label: "Qualified Leads", value: "+160%" },
      metric2: { label: "CPA Reduction", value: "-60%" }
    },
    {
      id: "case-3",
      title: "Fitness & Wellness Mobile App",
      category: "App Growth & Installs",
      client: "FitPulse Health & Fitness App",
      liveLink: "https://play.google.com",
      description: "Produced 12 user-generated TikTok/Reels ads and leveraged deep app-linking on Google App Campaigns to maximize paid trial activations.",
      fullDetails: "To scale app installs across Southeast Asia and Bangladesh, we tested 12 vertical hook-driven short videos on Meta Reels and YouTube Shorts. We utilized deep app-linking directly to Google Play and Apple App Store, reducing install drop-off. The campaign generated over 25,000 installs at an average $2.10 Cost Per Install (CPI) with high 7-day retention.",
      deliverables: [
        "Meta Reels & YouTube Shorts Video Production",
        "Google App Campaigns (UAC) Optimization",
        "Deep App-Linking & Play Store Funnel",
        "A/B Testing Creative Hooks & Call-to-Actions"
      ],
      image: "/images/case_fitness.jpg",
      metric1: { label: "Installs Growth", value: "+300%" },
      metric2: { label: "Cost Per Install", value: "$2.10" }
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
