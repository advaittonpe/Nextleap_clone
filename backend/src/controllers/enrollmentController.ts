
import { Request, Response } from "express";
import prisma from "../config/prisma.js";

const allowedCourses = [
  "Data Analytics",
  "Data Science",
  "Generative AI",
  "Agentic AI",
  "Cyber Security",
  "Investment Banking",
  "Supply Chain & Logistics",
];

const allowedCurrencies = ["GBP", "INR", "USD", "AUD"];

// Normalize programme names received from the frontend.
const normalizeProgram = (program: string): string => {
  const cleanedProgram = program
    .trim()
    .replace(/\s+(programme|program|course)$/i, "")
    .replace(/\s+/g, " ")
    .toLowerCase();

  return (
    allowedCourses.find(
      (course) => course.toLowerCase() === cleanedProgram
    ) || ""
  );
};

export const createEnrollment = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      fullName,
      email,
      phone,
      country,
      currency,
      program,
      programmePrice,
      streetAddress,
      city,
      state,
      zipCode,
      billingCountry,
      couponCode,
    } = req.body;

    // Validate required fields.
    const requiredFields = [
      fullName,
      email,
      country,
      currency,
      program,
      programmePrice,
      streetAddress,
      city,
      state,
      zipCode,
      billingCountry,
    ];

    if (
      requiredFields.some(
        (field) =>
          field === undefined ||
          field === null ||
          String(field).trim() === ""
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Please complete all required fields.",
      });
    }

    // Validate data types.
    if (
      typeof fullName !== "string" ||
      typeof email !== "string" ||
      typeof country !== "string" ||
      typeof currency !== "string" ||
      typeof program !== "string" ||
      typeof streetAddress !== "string" ||
      typeof city !== "string" ||
      typeof state !== "string" ||
      typeof zipCode !== "string" ||
      typeof billingCountry !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid form details.",
      });
    }

    // Normalize email.
    const normalizedEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Normalize and validate programme.
    const normalizedProgram = normalizeProgram(program);

    console.log("Received programme:", program);
    console.log("Normalized programme:", normalizedProgram);

    if (!normalizedProgram) {
      return res.status(400).json({
        success: false,
        message: "Invalid programme selected.",
      });
    }

    // Validate currency.
    const normalizedCurrency = currency.trim().toUpperCase();

    if (!allowedCurrencies.includes(normalizedCurrency)) {
      return res.status(400).json({
        success: false,
        message: "Unsupported currency.",
      });
    }

    // Validate price.
    const price = Number(programmePrice);

    if (!Number.isFinite(price) || price <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid programme price.",
      });
    }

    // Temporary: using the submitted price.
    // Before enabling real payments, replace this with
    // server-side programme pricing and coupon validation.

    const enrollment = await prisma.enrollment.create({
      data: {
        fullName: fullName.trim(),
        email: normalizedEmail,
        phone:
          typeof phone === "string" && phone.trim()
            ? phone.trim()
            : null,

        country: country.trim(),
        currency: normalizedCurrency,
        program: normalizedProgram,

        programmePrice: price,
        payableAmount: price,

        streetAddress: streetAddress.trim(),
        city: city.trim(),
        state: state.trim(),
        zipCode: zipCode.trim(),
        billingCountry: billingCountry.trim(),

        couponCode:
          typeof couponCode === "string" && couponCode.trim()
            ? couponCode.trim().toUpperCase()
            : null,

        paymentMethod: "STRIPE",
        paymentStatus: "PENDING",
        enrollmentStatus: "PENDING",
      },
    });

    return res.status(201).json({
      success: true,
      message: "Enrolment details saved successfully.",
      enrollment: {
        id: enrollment.id,
        fullName: enrollment.fullName,
        email: enrollment.email,
        program: enrollment.program,
        paymentStatus: enrollment.paymentStatus,
        enrollmentStatus: enrollment.enrollmentStatus,
      },
    });
  } catch (error) {
    console.error("Create enrollment error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit enrolment. Please try again.",
    });
  }
};
