// Generates the SHA-256 hash used by the locked résumé.
// Usage:  npm run password:hash -- "your new password"
import { createHash } from "node:crypto";

const password = process.argv.slice(2).join(" ").trim();

if (!password) {
  console.error('Usage: npm run password:hash -- "your new password"');
  process.exit(1);
}

const hash = createHash("sha256")
  .update(password.normalize("NFC"))
  .digest("hex");

console.log(hash);
