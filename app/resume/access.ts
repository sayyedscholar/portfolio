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
  // Temporary password: "open-sesame" — change this before you share the site.
  "d7ecdf25eaf3deba0f2628771dbdd22d4138ab6cf38f91ed02a2ca0dec7c8ab7";

/** Amount in rupees for the paid-access option. */
export const RESUME_PRICE = 100;

/** sessionStorage flag so a refresh does not re-lock the page. */
export const RESUME_UNLOCK_KEY = "resume:unlocked";
