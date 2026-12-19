
import type { Request, Response } from "express";
import prisma from "../config/prisma.js";

// Allowed courses
const allowedCourses = [
  "Data Analytics",
  "Data Science",
  "Generative AI",
  "Cyber Security",
  "Science Tuition",
  "English Tuition",
  "English Language Course",
  "French Language Course",
  "German Language Course",
];

// Allowed enquiry statuses
const allowedStatuses = [
  "NEW",
  "CONTACTED",
  "CONVERTED",
  "CLOSED",
];

// =====================================================
// 1. CREATE CONTACT ENQUIRY - PUBLIC API
// POST /api/contact-enquiries
// =====================================================

export const createContactEnquiry = async (
  req: Request,
  res: Response
) => {
  try {
    const { name, course, email, phone, concern } = req.body;

    if (!name || !course || !email || !concern) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    const cleanName = String(name).trim();
    const cleanCourse = String(course).trim();
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanPhone = phone ? String(phone).trim() : null;
    const cleanConcern = String(concern).trim();

    // Validate name
    if (cleanName.length < 2 || cleanName.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Name must be between 2 and 100 characters.",
      });
    }

    // Validate course
    if (!allowedCourses.includes(cleanCourse)) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid course.",
      });
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !emailRegex.test(cleanEmail) ||
      cleanEmail.length > 254
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Validate optional phone
    if (cleanPhone && cleanPhone.length > 20) {
      return res.status(400).json({
        success: false,
        message: "Phone number is too long.",
      });
    }

    // Validate concern
    if (
      cleanConcern.length < 5 ||
      cleanConcern.length > 2000
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Your concern must be between 5 and 2000 characters.",
      });
    }

    // Save enquiry in PostgreSQL
    const enquiry = await prisma.contactEnquiry.create({
      data: {
        name: cleanName,
        course: cleanCourse,
        email: cleanEmail,
        phone: cleanPhone,
        concern: cleanConcern,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Your enquiry has been submitted successfully.",
      enquiryId: enquiry.id,
    });
  } catch (error) {
    console.error("Contact enquiry submission failed:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit your enquiry. Please try again.",
    });
  }
};

// =====================================================
// 2. GET ALL CONTACT ENQUIRIES - ADMIN API
// GET /api/contact-enquiries
// =====================================================

export const getAllContactEnquiries = async (
  req: Request,
  res: Response
) => {
  try {
    const page = Math.max(
      1,
      Number(req.query.page) || 1
    );

    const limit = Math.min(
      100,
      Math.max(1, Number(req.query.limit) || 10)
    );

    const search = String(req.query.search || "").trim();
    const status = String(req.query.status || "").trim();

    const where: any = {};

    // Search by name, email, phone, or course
    if (search) {
      where.OR = [
        {
          name: {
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
          course: {
            contains: search,
            mode: "insensitive",
          },
        },
      ];
    }

    // Filter by status
    if (status && status !== "ALL") {
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid enquiry status filter.",
        });
      }

      where.status = status;
    }

    const [enquiries, total] = await Promise.all([
      prisma.contactEnquiry.findMany({
        where,
        orderBy: {
          createdAt: "desc",
        },
        skip: (page - 1) * limit,
        take: limit,
      }),

      prisma.contactEnquiry.count({
        where,
      }),
    ]);

    return res.status(200).json({
      success: true,
      enquiries,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Fetching contact enquiries failed:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch contact enquiries.",
    });
  }
};

// =====================================================
// 3. UPDATE CONTACT ENQUIRY STATUS - ADMIN API
// PATCH /api/contact-enquiries/:id/status
// =====================================================

export const updateContactEnquiryStatus = async (
  req: Request,
  res: Response
) => {
  try {
    // Express 5 can type route params as string | string[]
    const paramId = req.params.id;

    const id = Array.isArray(paramId)
      ? paramId[0]
      : paramId;

    const { status } = req.body;

    // Validate ID
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Enquiry ID is required.",
      });
    }

    // Validate status
    if (
      typeof status !== "string" ||
      !allowedStatuses.includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry status.",
      });
    }

    // Check whether enquiry exists
    const existingEnquiry =
      await prisma.contactEnquiry.findUnique({
        where: { id },
      });

    if (!existingEnquiry) {
      return res.status(404).json({
        success: false,
        message: "Contact enquiry not found.",
      });
    }

    // Update enquiry status
    const enquiry = await prisma.contactEnquiry.update({
      where: { id },
      data: {
        status,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Contact enquiry status updated successfully.",
      enquiry,
    });
  } catch (error) {
    console.error("Updating contact enquiry status failed:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update enquiry status.",
    });
  }
};
