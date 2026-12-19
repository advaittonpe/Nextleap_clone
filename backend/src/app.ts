
import "dotenv/config";

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import prisma from "./config/prisma.js";

import ebookEnquiryRoutes from "./routes/ebookEnquiryRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import contactEnquiryRoutes from "./routes/contactEnquiryRoutes.js";
import enrollmentRoutes from "./routes/enrollmentRoutes.js";
import demoBookingRoutes from "./routes/demoBookingRoutes.js";

const app = express();

// CORS configuration
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Authentication routes
app.use("/api/auth", authRoutes);

// E-book enquiry routes
app.use("/api/ebook-enquiries", ebookEnquiryRoutes);

// Contact enquiry routes
app.use("/api/contact-enquiries", contactEnquiryRoutes);

app.use("/api/enrollments", enrollmentRoutes);

app.use("/api/demo-bookings", demoBookingRoutes);

// Backend health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "NextLeap backend is running!",
  });
});

// Database health check
app.get("/api/health/db", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
      success: true,
      message: "PostgreSQL connected successfully!",
    });
  } catch (error) {
    console.error("Database connection failed:", error);

    res.status(500).json({
      success: false,
      message: "Database connection failed.",
    });
  }
});

export default app;
