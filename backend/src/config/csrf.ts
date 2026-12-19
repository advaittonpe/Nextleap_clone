
import "dotenv/config";

import { doubleCsrf } from "csrf-csrf";

const csrfSecret = process.env.CSRF_SECRET;

if (!csrfSecret || csrfSecret.length < 32) {
  throw new Error(
    "CSRF_SECRET is missing or too short. Check backend/.env"
  );
}

const isProduction = process.env.NODE_ENV === "production";

const {
  generateCsrfToken,
  doubleCsrfProtection,
} = doubleCsrf({
  getSecret: () => csrfSecret,

  // Bind the CSRF token to the admin's JWT cookie.
  // Anonymous requests use a separate identifier.
  getSessionIdentifier: (req) =>
    req.cookies?.nextleap_admin_token || "anonymous",

  cookieName: "nextleap_csrf_token",

  cookieOptions: {
    httpOnly: true,
    secure: isProduction,
    sameSite: "strict",
    path: "/",
  },

  ignoredMethods: ["GET", "HEAD", "OPTIONS"],

  getCsrfTokenFromRequest: (req) =>
    req.headers["x-csrf-token"] as string | undefined,
});

export {
  generateCsrfToken,
  doubleCsrfProtection,
};
