
import { Router } from "express";
import {rateLimit} from "express-rate-limit";

import {
  createEbookEnquiry,
  getAllEbookEnquiries,
  updateEbookEnquiryStatus,
  getEbookEnquiryStats,
  getEbookEnquiryAnalytics,
  getEbookWiseEnquiryStats,
  exportEbookEnquiries,
} from "../controllers/ebookEnquiryController.js";

import { authenticateAdmin } from "../middleware/authMiddleware.js";

import { doubleCsrfProtection } from "../config/csrf.js";

const router = Router();

// =====================================================
// PUBLIC ENQUIRY RATE LIMITER
// =====================================================

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 10, // Maximum 10 submissions per IP
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message:
      "Too many enquiry submissions. Please try again after 15 minutes.",
  },
});

// =====================================================
// PUBLIC ROUTE
// =====================================================

// Website visitors can submit e-book enquiries
router.post(
  "/",
  enquiryLimiter,
  createEbookEnquiry
);

// =====================================================
// PROTECTED ADMIN ROUTES
// =====================================================

// Dashboard statistics
router.get(
  "/stats",
  authenticateAdmin,
  getEbookEnquiryStats
);

// Daily analytics
router.get(
  "/analytics",
  authenticateAdmin,
  getEbookEnquiryAnalytics
);

// E-book-wise statistics
router.get(
  "/ebook-stats",
  authenticateAdmin,
  getEbookWiseEnquiryStats
);

// Export enquiries as CSV
router.get(
  "/export",
  authenticateAdmin,
  exportEbookEnquiries
);

// Get enquiries with search, filters and pagination
router.get(
  "/",
  authenticateAdmin,
  getAllEbookEnquiries
);

// Update enquiry status
router.patch(
  "/:id/status",
  authenticateAdmin,
  doubleCsrfProtection,
  updateEbookEnquiryStatus
);

export default router;
