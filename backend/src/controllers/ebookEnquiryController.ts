
import type { Request, Response } from "express";
import prisma from "../config/prisma.js";

// Allowed enquiry statuses
const allowedStatuses = [
  "NEW",
  "CONTACTED",
  "CONVERTED",
  "CLOSED",
];

// =====================================================
// 1. CREATE E-BOOK ENQUIRY
// POST /api/ebook-enquiries
// =====================================================

export const createEbookEnquiry = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { fullName, email, phone, ebookSlug } = req.body ?? {};

    if (!fullName || !email || !phone || !ebookSlug) {
      res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
      return;
    }

    const name = String(fullName).trim();
    const normalizedEmail = String(email).trim().toLowerCase();
    const normalizedPhone = String(phone).trim();
    const slug = String(ebookSlug).trim();

    // Validate name
    if (name.length < 2 || name.length > 100 || /\d/.test(name)) {
      res.status(400).json({
        success: false,
        message: "Please enter a valid full name.",
      });
      return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
      return;
    }

    // Validate phone
    const phoneDigits = normalizedPhone.replace(/\D/g, "");

    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      res.status(400).json({
        success: false,
        message: "Please enter a valid phone number.",
      });
      return;
    }

    // Find selected e-book
    const ebook = await prisma.ebook.findUnique({
      where: { slug },
    });

    if (!ebook || !ebook.isActive) {
      res.status(404).json({
        success: false,
        message: "Selected e-book was not found.",
      });
      return;
    }

    // Save enquiry
    const enquiry = await prisma.ebookEnquiry.create({
      data: {
        fullName: name,
        email: normalizedEmail,
        phone: normalizedPhone,
        ebookId: ebook.id,
      },
    });

    res.status(201).json({
      success: true,
      message: "Your e-book enquiry has been submitted successfully!",
      data: {
        enquiryId: enquiry.id,
        ebook: ebook.title,
        status: enquiry.status,
      },
    });
  } catch (error) {
    console.error("E-book enquiry error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while submitting your enquiry.",
    });
  }
};

// =====================================================
// 2. GET ALL ENQUIRIES WITH SEARCH, FILTERS & PAGINATION
// GET /api/ebook-enquiries
// =====================================================

export const getAllEbookEnquiries = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const search =
      typeof req.query.search === "string"
        ? req.query.search.trim()
        : "";

    const status =
      typeof req.query.status === "string"
        ? req.query.status.trim().toUpperCase()
        : "";

    const ebookSlug =
      typeof req.query.ebookSlug === "string"
        ? req.query.ebookSlug.trim()
        : "";

    const parsedPage = Number(req.query.page ?? 1);
    const parsedLimit = Number(req.query.limit ?? 10);

    if (
      !Number.isSafeInteger(parsedPage) ||
      !Number.isSafeInteger(parsedLimit) ||
      parsedPage < 1 ||
      parsedLimit < 1
    ) {
      res.status(400).json({
        success: false,
        message: "Page and limit must be positive integers.",
      });
      return;
    }

    const page = parsedPage;
    const limit = Math.min(parsedLimit, 100);
    const skip = (page - 1) * limit;

    // Validate status filter
    if (status && !allowedStatuses.includes(status)) {
      res.status(400).json({
        success: false,
        message: "Invalid status filter.",
        allowedStatuses,
      });
      return;
    }

    // Build filters
    const where: any = {};

    if (search) {
      where.OR = [
        {
          fullName: {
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
          },
        },
      ];
    }

    if (status) {
      where.status = status;
    }

    if (ebookSlug) {
      where.ebook = {
        is: {
          slug: ebookSlug,
        },
      };
    }

    // Fetch enquiries and total count
    const [enquiries, totalRecords] = await Promise.all([
      prisma.ebookEnquiry.findMany({
        where,
        include: {
          ebook: {
            select: {
              title: true,
              slug: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
        skip,
        take: limit,
      }),

      prisma.ebookEnquiry.count({
        where,
      }),
    ]);

    const totalPages = Math.ceil(totalRecords / limit);

    res.status(200).json({
      success: true,
      count: enquiries.length,
      pagination: {
        totalRecords,
        currentPage: page,
        pageSize: limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
      data: enquiries,
    });
  } catch (error) {
    console.error("Fetch enquiries error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while fetching enquiries.",
    });
  }
};

// =====================================================
// 3. UPDATE ENQUIRY STATUS
// PATCH /api/ebook-enquiries/:id/status
// =====================================================

export const updateEbookEnquiryStatus = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const status = req.body?.status;

    // Validate enquiry ID
    if (!id) {
      res.status(400).json({
        success: false,
        message: "Enquiry ID is required.",
      });
      return;
    }

    // Normalize status
    const normalizedStatus =
      typeof status === "string"
        ? status.trim().toUpperCase()
        : "";

    // Validate status
    if (!allowedStatuses.includes(normalizedStatus)) {
      res.status(400).json({
        success: false,
        message: "Invalid status.",
        allowedStatuses,
      });
      return;
    }

    // Check whether enquiry exists
    const existingEnquiry = await prisma.ebookEnquiry.findUnique({
      where: { id },
    });

    if (!existingEnquiry) {
      res.status(404).json({
        success: false,
        message: "Enquiry not found.",
      });
      return;
    }

    // Update enquiry status
    const updatedEnquiry = await prisma.ebookEnquiry.update({
      where: { id },
      data: {
        status: normalizedStatus,
      },
      include: {
        ebook: {
          select: {
            title: true,
            slug: true,
          },
        },
      },
    });

    res.status(200).json({
      success: true,
      message: "Enquiry status updated successfully.",
      data: updatedEnquiry,
    });
  } catch (error) {
    console.error("Update enquiry status error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while updating enquiry status.",
    });
  }
};

// =====================================================
// 4. GET ENQUIRY DASHBOARD STATISTICS
// GET /api/ebook-enquiries/stats
// =====================================================

export const getEbookEnquiryStats = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const [totalEnquiries, statusCounts] = await Promise.all([
      prisma.ebookEnquiry.count(),

      prisma.ebookEnquiry.groupBy({
        by: ["status"],
        _count: {
          _all: true,
        },
      }),
    ]);

    const stats = {
      total: totalEnquiries,
      new: 0,
      contacted: 0,
      converted: 0,
      closed: 0,
    };

    statusCounts.forEach((item) => {
      const normalizedStatus = item.status.toUpperCase();

      switch (normalizedStatus) {
        case "NEW":
          stats.new = item._count._all;
          break;

        case "CONTACTED":
          stats.contacted = item._count._all;
          break;

        case "CONVERTED":
          stats.converted = item._count._all;
          break;

        case "CLOSED":
          stats.closed = item._count._all;
          break;
      }
    });

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    console.error("Enquiry statistics error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch enquiry statistics.",
    });
  }
};

// =====================================================
// 5. GET DAILY ENQUIRY ANALYTICS
// GET /api/ebook-enquiries/analytics
// =====================================================

export const getEbookEnquiryAnalytics = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // Calculate the last 30 days, including today (UTC)
    const endDate = new Date();
    endDate.setUTCHours(0, 0, 0, 0);
    endDate.setUTCDate(endDate.getUTCDate() + 1);

    const startDate = new Date(endDate);
    startDate.setUTCDate(startDate.getUTCDate() - 30);

    // Fetch daily enquiry counts from PostgreSQL
    const dailyCounts = await prisma.$queryRaw<
      Array<{ day: Date; count: number }>
    >`
      SELECT
        DATE_TRUNC('day', "createdAt") AS day,
        COUNT(*)::int AS count
      FROM "EbookEnquiry"
      WHERE "createdAt" >= ${startDate}
        AND "createdAt" < ${endDate}
      GROUP BY DATE_TRUNC('day', "createdAt")
      ORDER BY day ASC
    `;

    // Convert results into a date-to-count map
    const countMap = new Map<string, number>();

    dailyCounts.forEach((item) => {
      const dateKey = new Date(item.day).toISOString().slice(0, 10);
      countMap.set(dateKey, item.count);
    });

    // Fill missing dates with zero
    const analytics: Array<{
      date: string;
      enquiries: number;
    }> = [];

    for (let i = 0; i < 30; i++) {
      const currentDate = new Date(startDate);
      currentDate.setUTCDate(startDate.getUTCDate() + i);

      const dateKey = currentDate.toISOString().slice(0, 10);

      analytics.push({
        date: dateKey,
        enquiries: countMap.get(dateKey) ?? 0,
      });
    }

    res.status(200).json({
      success: true,
      message: "Enquiry analytics fetched successfully.",
      data: analytics,
    });
  } catch (error) {
    console.error("Enquiry analytics error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch enquiry analytics.",
    });
  }
};

// =====================================================
// 6. GET ENQUIRIES GROUPED BY E-BOOK
// GET /api/ebook-enquiries/ebook-stats
// =====================================================

export const getEbookWiseEnquiryStats = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // Fetch every e-book and its enquiry count
    const ebookStats = await prisma.ebook.findMany({
      select: {
        id: true,
        title: true,
        slug: true,
        _count: {
          select: {
            enquiries: true,
          },
        },
      },
      orderBy: {
        title: "asc",
      },
    });

    // Prepare response data
    const data = ebookStats.map((ebook) => ({
      ebookId: ebook.id,
      ebookTitle: ebook.title,
      ebookSlug: ebook.slug,
      totalEnquiries: ebook._count.enquiries,
    }));

    // Sort by enquiry count, highest first
    data.sort((a, b) => b.totalEnquiries - a.totalEnquiries);

    res.status(200).json({
      success: true,
      message: "E-book-wise enquiry statistics fetched successfully.",
      data,
    });
  } catch (error) {
    console.error("E-book-wise enquiry statistics error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch e-book-wise enquiry statistics.",
    });
  }
};

// =====================================================
// 7. EXPORT ENQUIRIES AS CSV
// GET /api/ebook-enquiries/export
// =====================================================

export const exportEbookEnquiries = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const search =
      typeof req.query.search === "string"
        ? req.query.search.trim()
        : "";

    const status =
      typeof req.query.status === "string"
        ? req.query.status.trim().toUpperCase()
        : "";

    const ebookSlug =
      typeof req.query.ebookSlug === "string"
        ? req.query.ebookSlug.trim()
        : "";

    // Validate status filter
    if (status && !allowedStatuses.includes(status)) {
      res.status(400).json({
        success: false,
        message: "Invalid status filter.",
        allowedStatuses,
      });
      return;
    }

    // Build filters
    const where: any = {};

    if (search) {
      where.OR = [
        {
          fullName: {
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
          },
        },
      ];
    }

    if (status) {
      where.status = status;
    }

    if (ebookSlug) {
      where.ebook = {
        is: {
          slug: ebookSlug,
        },
      };
    }

    // Fetch ALL matching enquiries without pagination
    const enquiries = await prisma.ebookEnquiry.findMany({
      where,
      include: {
        ebook: {
          select: {
            title: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    // Escape CSV values and prevent formula injection
    const escapeCsv = (value: unknown): string => {
      let text = String(value ?? "");

      if (/^[\s]*[=+\-@\t\r]/.test(text)) {
        text = `'${text}`;
      }

      return `"${text.replace(/"/g, '""')}"`;
    };

    const headers = [
      "Full Name",
      "Email",
      "Phone",
      "E-book",
      "Status",
      "Submitted At",
    ];

    const rows = enquiries.map((enquiry) => [
      enquiry.fullName,
      enquiry.email,
      enquiry.phone,
      enquiry.ebook.title,
      enquiry.status,
      enquiry.createdAt.toISOString(),
    ]);

    const csv = [
      headers.map(escapeCsv).join(","),
      ...rows.map((row) => row.map(escapeCsv).join(",")),
    ].join("\r\n");

    // UTF-8 BOM helps Excel display characters correctly
    const csvWithBom = "\uFEFF" + csv;

    const filename = `nextleap-enquiries-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    res.setHeader("Content-Type", "text/csv; charset=utf-8");

    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${filename}"`
    );

    res.status(200).send(csvWithBom);
  } catch (error) {
    console.error("Export enquiries error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to export enquiries.",
    });
  }
};
