
import { Router } from "express";
import { rateLimit } from "express-rate-limit";

import {
  createDemoBooking,
  getAllDemoBookings,
  updateDemoBookingStatus,
} from "../controllers/demoBookingController.js";

import { authenticateAdmin } from "../middleware/authMiddleware.js";
import { doubleCsrfProtection } from "../config/csrf.js";

const router = Router();

const demoBookingLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

router.post("/", demoBookingLimiter, createDemoBooking);

router.get("/", authenticateAdmin, getAllDemoBookings);

router.patch(
  "/:id/status",
  authenticateAdmin,
  doubleCsrfProtection,
  updateDemoBookingStatus
);

export default router;
