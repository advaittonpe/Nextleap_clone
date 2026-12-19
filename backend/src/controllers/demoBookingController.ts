
import { Request, Response } from "express";
import prisma from "../config/prisma.js";

// Allowed demo booking statuses
const allowedStatuses = [
  "NEW",
  "CONTACTED",
  "CONFIRMED",
  "COMPLETED",
  "CANCELLED",
];

// =====================================================
// 1. CREATE DEMO BOOKING - PUBLIC API
// POST /api/demo-bookings
// =====================================================

export const createDemoBooking = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      courseType = "SCHOOL_TUITION",
      parentName,
      name,
      email,
      phone,
      childClass,
      board,
      subject,
      language,
      goal,
      level,
      preferredBatch,
    } = req.body;

    const normalizedEmail = String(email || "")
      .trim()
      .toLowerCase();

    const normalizedPhone = String(phone || "").trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!normalizedEmail || !emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    if (!normalizedPhone) {
      return res.status(400).json({
        success: false,
        message: "Phone number is required.",
      });
    }

    let bookingData: any;

    // LANGUAGE DEMO BOOKING
    if (courseType === "LANGUAGE") {
      const studentName = String(name || parentName || "").trim();

      if (
        !studentName ||
        !language ||
        !goal ||
        !level ||
        !preferredBatch
      ) {
        return res.status(400).json({
          success: false,
          message: "Please complete all required language booking fields.",
        });
      }

      if (!["English", "French", "German"].includes(language)) {
        return res.status(400).json({
          success: false,
          message: "Please select a valid language.",
        });
      }

      bookingData = {
        parentName: studentName,
        email: normalizedEmail,
        phone: normalizedPhone,
        courseType: "LANGUAGE",
        language: String(language).trim(),
        goal: String(goal).trim(),
        level: String(level).trim(),
        preferredBatch: String(preferredBatch).trim(),
      };
    }

    // SCHOOL TUITION DEMO BOOKING
    else if (courseType === "SCHOOL_TUITION") {
      const studentName = String(parentName || name || "").trim();

      if (
        !studentName ||
        !childClass ||
        !board ||
        !subject
      ) {
        return res.status(400).json({
          success: false,
          message: "All school demo booking fields are required.",
        });
      }

      bookingData = {
        parentName: studentName,
        email: normalizedEmail,
        phone: normalizedPhone,
        courseType: "SCHOOL_TUITION",
        childClass: String(childClass).trim(),
        board: String(board).trim(),
        subject: String(subject).trim(),
      };
    } else {
      return res.status(400).json({
        success: false,
        message: "Invalid booking type.",
      });
    }

    const booking = await prisma.demoBooking.create({
      data: bookingData,
    });

    return res.status(201).json({
      success: true,
      message: "Your free demo class request has been submitted successfully.",
      bookingId: booking.id,
    });
  } catch (error) {
    console.error("Demo booking creation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit your request. Please try again later.",
    });
  }
};

// =====================================================
// 2. GET ALL DEMO BOOKINGS - ADMIN API
// GET /api/demo-bookings
// =====================================================

export const getAllDemoBookings = async (
  req: Request,
  res: Response
) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);

    const limit = Math.min(
      100,
      Math.max(1, Number(req.query.limit) || 10)
    );

    const search = String(req.query.search || "").trim();
    const status = String(req.query.status || "").trim();

    const where: any = {};

    if (search) {
      where.OR = [
        {
          parentName: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          email: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          phone: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          childClass: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          board: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          subject: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          language: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          goal: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          level: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          preferredBatch: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          courseType: {
            contains: search,
            mode: "insensitive",
          },
        },
      ];
    }

    if (status && status !== "ALL") {
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking status filter.",
        });
      }

      where.status = status;
    }

    const [bookings, total] = await Promise.all([
      prisma.demoBooking.findMany({
        where,
        orderBy: {
          createdAt: "desc",
        },
        skip: (page - 1) * limit,
        take: limit,
      }),

      prisma.demoBooking.count({ where }),
    ]);

    return res.status(200).json({
      success: true,
      bookings,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Fetching demo bookings failed:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch demo bookings.",
    });
  }
};

// =====================================================
// 3. UPDATE DEMO BOOKING STATUS - ADMIN API
// PATCH /api/demo-bookings/:id/status
// =====================================================

export const updateDemoBookingStatus = async (
  req: Request,
  res: Response
) => {
  try {
    const paramId = req.params.id;

    const id = Array.isArray(paramId)
      ? paramId[0]
      : paramId;

    const { status } = req.body;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Booking ID is required.",
      });
    }

    if (
      typeof status !== "string" ||
      !allowedStatuses.includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status.",
      });
    }

    const existingBooking = await prisma.demoBooking.findUnique({
      where: { id },
    });

    if (!existingBooking) {
      return res.status(404).json({
        success: false,
        message: "Demo booking not found.",
      });
    }

    const booking = await prisma.demoBooking.update({
      where: { id },
      data: { status },
    });

    return res.status(200).json({
      success: true,
      message: "Demo booking status updated successfully.",
      booking,
    });
  } catch (error) {
    console.error("Updating demo booking status failed:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update demo booking status.",
    });
  }
};
