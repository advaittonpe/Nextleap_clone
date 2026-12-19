
import { Router } from "express";
import {rateLimit} from "express-rate-limit";

import {
  createContactEnquiry,
  getAllContactEnquiries,
  updateContactEnquiryStatus,
} from "../controllers/contactEnquiryController.js";

import { authenticateAdmin } from "../middleware/authMiddleware.js";
import { doubleCsrfProtection } from "../config/csrf.js";

const router = Router();

// Rate limit public Contact Us submissions
const contactEnquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message:
      "Too many enquiries submitted. Please try again after 15 minutes.",
  },
});

// Public API: Submit Contact Us enquiry
router.post("/", contactEnquiryLimiter, createContactEnquiry);

// Admin API: Get all Contact Us enquiries
router.get(
  "/",
  authenticateAdmin,
  getAllContactEnquiries
);

// Admin API: Update enquiry status
router.patch(
  "/:id/status",
  authenticateAdmin,
  doubleCsrfProtection,
  updateContactEnquiryStatus
);

export default router;
