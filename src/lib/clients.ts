export interface ClientWork {
  name: string;
  category: string;
  description: string;
  services: string[];
  website?: string;
  facebook?: string;
  status: "Active Client" | "Live Project";
}

// Real client work shared by Tajul Shahin (2026-12-27). Website and page
// names verified from the live sites/pages. No results are claimed here;
// add a `result` only when the client has approved sharing real numbers.
export const clientWork: ClientWork[] = [
  {
    name: "Limelight Studio",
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
    category: "Health Supplement, Bangladesh",
    description:
      "Product landing page for the MASSORA weight-gain supplement with cash-on-delivery ordering for Bangladesh customers.",
    services: ["Product Landing Page", "COD Order Funnel"],
    website: "https://aibatahexpress.com/",
    status: "Live Project",
  },
  {
    name: "Veloura Fashion",
    category: "Fashion Brand, Bangladesh",
    description:
      "Fashion brand growing through Facebook page marketing and ad campaigns.",
    services: ["Facebook Marketing", "Ad Creative"],
    facebook: "https://www.facebook.com/velourafashionshop/",
    status: "Active Client",
  },
  {
    name: "Nourin Fashion Zone",
    category: "Fashion Brand, Dhaka",
    description:
      "Dhaka fashion brand promoted through Facebook page marketing and ad campaigns.",
    services: ["Facebook Marketing", "Ad Creative"],
    facebook: "https://www.facebook.com/profile.php?id=61594272119987",
    status: "Active Client",
  },
  {
    name: "Euro Cleaning",
    category: "Cleaning Service, Bangladesh",
    description:
      "Cleaning service brand acquiring customers through Facebook page marketing.",
    services: ["Facebook Marketing", "Lead Generation"],
    facebook: "https://www.facebook.com/profile.php?id=61592630122304",
    status: "Active Client",
  },
];
