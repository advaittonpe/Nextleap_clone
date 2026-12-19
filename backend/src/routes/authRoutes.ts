
import { Router } from "express";
import {rateLimit} from "express-rate-limit";

import {
  adminLogin,
  adminLogout,
} from "../controllers/authController.js";

import { authenticateAdmin } from "../middleware/authMiddleware.js";

import {
  generateCsrfToken,
  doubleCsrfProtection,
} from "../config/csrf.js";

const router = Router();

// =====================================================
// LOGIN RATE LIMITER
// =====================================================

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again after 15 minutes.",
  },
});

// =====================================================
// GENERATE CSRF TOKEN
// =====================================================

router.get("/csrf-token", (req, res) => {
  const token = generateCsrfToken(req, res, {
    overwrite: true,
  });

  return res.status(200).json({
    success: true,
    csrfToken: token,
  });
});

// =====================================================
// AUTH ROUTES
// =====================================================

// Login: rate limiting + CSRF protection
router.post(
  "/login",
  loginLimiter,
  doubleCsrfProtection,
  adminLogin
);

// Logout: authentication + CSRF protection
router.post(
  "/logout",
  authenticateAdmin,
  doubleCsrfProtection,
  adminLogout
);

// Check current admin session
router.get("/me", authenticateAdmin, (req, res) => {
  return res.status(200).json({
    success: true,
    data: res.locals.admin,
  });
});

export default router;
