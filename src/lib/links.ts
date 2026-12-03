/**
 * Single source of truth for cross-site URLs and canonical contact details
 * across the Omanut HaKesher ecosystem.
 */
export const ECOSYSTEM_LINKS = {
  main: "https://omanut-hakesher-website.vercel.app",
  bookSite: "https://omanut-hakesher-book-site.vercel.app",
  courseSite: "https://haderech-next.vercel.app",
  courseDashboard: "https://haderech-next.vercel.app/dashboard",
  contactEmail: "hello@omanut-hakesher.co.il",
  phoneDisplay: "051-251-8025",
  phoneHref: "tel:+972512518025",
  whatsappHref: "https://wa.me/972512518025",
} as const;
