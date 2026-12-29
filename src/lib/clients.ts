export interface ClientWork {
  name: string;
  category: string;
  description: string;
  services: string[];
  website?: string;
  facebook?: string;
  status: "Active Client" | "Live Project";
  logo: string;
}

// Real client work shared by Tazul Shahin (2026-12-27). Logos are each
// client's own brand logo from their live website or official Facebook page. Website and page
// names verified from the live sites/pages. No results are claimed here;
// add a `result` only when the client has approved sharing real numbers.
export const clientWork: ClientWork[] = [
  {
    name: "Limelight Studio",
    logo: "/images/clients/limelight-studio.png",
    category: "Wedding Photography & Cinematography, Dhaka",
    description:
      "Wedding photography and cinematography studio in Baridhara DOHS, Dhaka. Website and Facebook presence built to turn profile visits into package bookings.",
    services: ["Website", "Facebook Marketing"],
    website: "https://limelightstudio.studio/",
    facebook: "https://www.facebook.com/limelightsk/",
    status: "Active Client",
  },
  {
    name: "Chef Decor BD",
    logo: "/images/clients/chef-decor-bd.png",
    category: "Kitchen Products E-commerce, Bangladesh",
    description:
      "Kitchen product brand selling through a COD landing page funnel, with Facebook page marketing driving orders.",
    services: ["COD Landing Page", "Facebook Marketing"],
    website: "https://chefdecorbd.com/p/smart-kitchen-combo",
    facebook: "https://www.facebook.com/profile.php?id=61595670670680",
    status: "Active Client",
  },
  {
    name: "Munshi Point",
    logo: "/images/clients/munshi-point.png",
    category: "E-commerce Store, Dhaka",
    description:
      "Online store for quality products at competitive prices, supported by Facebook page marketing.",
    services: ["E-commerce Website", "Facebook Marketing"],
    website: "https://munshipoint.com/",
    facebook: "https://www.facebook.com/profile.php?id=100085748356126",
    status: "Active Client",
  },
  {
    name: "Ai Batah Express — MASSORA",
    logo: "/images/clients/ai-batah-express.png",
    category: "Health Supplement, Bangladesh",
    description:
      "Product landing page for the MASSORA weight-gain supplement with cash-on-delivery ordering for Bangladesh customers.",
    services: ["Product Landing Page", "COD Order Funnel"],
    website: "https://aibatahexpress.com/",
    status: "Live Project",
  },
  {
    name: "Veloura Fashion",
    logo: "/images/clients/veloura-fashion.png",
    category: "Fashion Brand, Bangladesh",
    description:
      "Fashion brand growing through Facebook page marketing and ad campaigns.",
    services: ["Facebook Marketing", "Ad Creative"],
    facebook: "https://www.facebook.com/velourafashionshop/",
    status: "Active Client",
  },
  {
    name: "Nourin Fashion Zone",
    logo: "/images/clients/nourin-fashion-zone.png",
    category: "Fashion Brand, Dhaka",
    description:
      "Dhaka fashion brand promoted through Facebook page marketing and ad campaigns.",
    services: ["Facebook Marketing", "Ad Creative"],
    facebook: "https://www.facebook.com/profile.php?id=61594272119987",
    status: "Active Client",
  },
  {
    name: "Euro Cleaning",
    logo: "/images/clients/euro-cleaning.png",
    category: "Cleaning Service, Bangladesh",
    description:
      "Cleaning service brand acquiring customers through Facebook page marketing.",
    services: ["Facebook Marketing", "Lead Generation"],
    facebook: "https://www.facebook.com/profile.php?id=61592630122304",
    status: "Active Client",
  },
  {
    name: "Chakri Hub",
    logo: "/images/clients/chakri-hub.png",
    category: "Job Portal, Bangladesh",
    description:
      "Job portal sharing the latest job circulars and hiring updates for freshers and professionals in Bangladesh.",
    services: ["Website", "Digital Marketing"],
    website: "https://chakrihub.com/",
    status: "Live Project",
  },
  {
    name: "Bangla Career",
    logo: "/images/clients/bangla-career.png",
    category: "Job Circular Website, Bangladesh",
    description:
      "Job information website publishing government, bank, NGO and private job circulars with practical application guidance for Bangladesh job seekers.",
    services: ["Website", "Digital Marketing"],
    website: "https://banglacareer.com/",
    status: "Live Project",
  },
  {
    name: "Food For Health",
    logo: "/images/clients/food-for-health.svg",
    category: "Community Health Organization, Milwaukee, USA",
    description:
      "Milwaukee community-based organization creating equitable access to healthy lives through medically tailored meals for underserved populations.",
    services: ["Website", "Digital Marketing"],
    website: "https://foodforhealth.org/",
    status: "Live Project",
  },
  {
    name: "Index Sales Center",
    logo: "/images/clients/index-sales-center.png",
    category: "Health Products E-commerce, Bangladesh",
    description:
      "Online store selling health and wellness products in Bangladesh with home delivery and secure payment.",
    services: ["E-commerce Website", "Digital Marketing"],
    website: "https://indexsalescenter.com/index.php",
    status: "Live Project",
  },
];
