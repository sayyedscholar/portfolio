/**
 * Single source of truth for identity, contact details and SEO.
 * Change these values here and they update across the site, metadata,
 * structured data, resume and sitemap.
 */
export const site = {
  name: "Amaanullah Sayyed",
  role: "Full Stack Developer",
  email: "sayyedscholar@gmail.com",
  phone: "+91 95032 40195",
  phoneHref: "tel:+919503240195",
  location: "Mumbai, India",
  timezone: "Asia/Kolkata",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://portfolio-amaanullah.vercel.app",
  startYear: 2013,
  upiId: "9503240195@upi",
  upiPayee: "Amaanullah Sayyed",
  socials: {
    github: "https://github.com/sayyedscholar",
    linkedin: "https://in.linkedin.com/in/amaanullah-sayyed-aa320ab0",
    instagram: "https://instagram.com/amaanullah.sayyed",
    facebook: "https://www.facebook.com/share/14Mmvte9vDA/",
    email: "mailto:sayyedscholar@gmail.com",
  },
} as const;

/**
 * Kept as a deliberate, conservative floor rather than a computed number.
 * "Since 2013" and "10+ years" agree with each other everywhere on the site.
 */
export const experience = {
  years: 10,
  label: "10+ years",
  since: "2013",
} as const;

export const mailtoHref = (subject?: string, body?: string) => {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${site.email}${query ? `?${query}` : ""}`;
};
