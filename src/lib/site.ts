export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.tazulshahin.com"
).replace(/\/+$/, "");

export const SITE_NAME = "Tazul Shahin";

export const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tazul-islam-2493073b7/" },
  { label: "YouTube", href: "https://www.youtube.com/@TajulIslamShahin-l1i" },
] as const;
