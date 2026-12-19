
import { Router } from "express";
import rateLimit from "express-rate-limit";
import { createEnrollment } from "../controllers/enrollmentController.js";

const router = Router();

const enrollmentLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many enrolment attempts. Please try again later.",
  },
});

router.post("/", enrollmentLimiter, createEnrollment);

export default router;
