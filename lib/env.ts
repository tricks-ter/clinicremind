/**
 * Runtime environment validation.
 * Called lazily on the first DB access so it never runs at build time.
 */

const REQUIRED = [
  "DATABASE_URL",
  "AUTH_SECRET",
  "NEXTAUTH_URL",
] as const;

let validated = false;

export function validateEnv() {
  if (validated) return;
  const missing = REQUIRED.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}\n` +
        `Copy .env.example → .env and fill in the values.`
    );
  }
  validated = true;
}
