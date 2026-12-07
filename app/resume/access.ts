/**
 * Settings for the locked résumé.
 *
 * The password itself is never shipped to the browser — only a SHA-256 hash
 * is compared on the client. Replace the hash below with your own:
 *
 *   npm run password:hash -- "your new password"
 *
 * or set NEXT_PUBLIC_RESUME_PASSWORD_HASH in your environment (Vercel →
 * Settings → Environment Variables) and redeploy.
 *
 * This is a presentation gate, not real security: the résumé is assembled
 * from `data/portfolio.json`, which is already public on the site. It stops
 * casual visitors and search engines, not someone reading the JS bundle.
 */
export const RESUME_PASSWORD_HASH =
  process.env.NEXT_PUBLIC_RESUME_PASSWORD_HASH ??
  // Hash of your chosen password. Change it with `npm run password:hash -- "..."`.
  "c199ac8873cc5eb5bc3f1c4f958fac982e0ba24ac83f8e9cb91419d01bca39cf";

/** Amount in rupees for the paid-access option. */
export const RESUME_PRICE = 100;

/** sessionStorage flag so a refresh does not re-lock the page. */
export const RESUME_UNLOCK_KEY = "resume:unlocked";

/** Cookie set after a verified gateway payment. */
export const RESUME_ACCESS_COOKIE = "resume_paid";

/** Paid access lasts a week; the password flow still lasts one tab. */
export const RESUME_ACCESS_TTL_SECONDS = 60 * 60 * 24 * 7;
