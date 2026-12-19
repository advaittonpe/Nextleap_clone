import { Fragment, useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import "../../admin/styles/Admin.css";

// =====================================================
// INTERFACES
// =====================================================

interface Enquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  status: "NEW" | "CONTACTED" | "CONVERTED" | "CLOSED";
  createdAt: string;
  ebook: {
    title: string;
    slug: string;
  };
}

interface EnquiryResponse {
  success: boolean;
  data: Enquiry[];
  pagination: {
    totalRecords: number;
    currentPage: number;
    pageSize: number;
    totalPages: number;
  };
}

interface EnquiryStats {
  total: number;
  new: number;
  contacted: number;
  converted: number;
  closed: number;
}

interface AnalyticsItem {
  date: string;
  enquiries: number;
}

interface EbookStats {
  ebookId: string;
  ebookTitle: string;
  ebookSlug: string;
  totalEnquiries: number;
}

interface ContactEnquiry {
  id: string;
  name: string;
  course: string;
  email: string;
  phone: string | null;
  concern: string;
  status: "NEW" | "CONTACTED" | "CONVERTED" | "CLOSED";
  createdAt: string;
}

interface ContactEnquiryResponse {
  success: boolean;
  enquiries: ContactEnquiry[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface DemoBooking {
  id: string;
  parentName: string;
  email: string;
  phone: string;
  courseType?: string | null;
  childClass?: string | null;
  board?: string | null;
  subject?: string | null;
  language?: string | null;
  goal?: string | null;
  level?: string | null;
  preferredBatch?: string | null;
  batch?: string | null;
  status: "NEW" | "CONTACTED" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
  createdAt: string;
}

interface DemoBookingResponse {
  success: boolean;
  message?: string;
  bookings: DemoBooking[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// =====================================================
// CONSTANTS
// =====================================================

const API_URL = "http://localhost:5000/api/ebook-enquiries";
const CONTACT_API_URL = "http://localhost:5000/api/contact-enquiries";
const DEMO_API_URL = "http://localhost:5000/api/demo-bookings";
const AUTH_URL = "http://localhost:5000/api/auth";

const EMPTY_STATS: EnquiryStats = {
  total: 0,
  new: 0,
  contacted: 0,
  converted: 0,
  closed: 0,
};

const CHART_COLORS = [
  "#60a5fa",
  "#a78bfa",
  "#34d399",
  "#fbbf24",
  "#f472b6",
];

// =====================================================
// MAIN COMPONENT
// =====================================================

function EnquiryDashboard() {
  const navigate = useNavigate();

  // =====================================================
  // AUTHENTICATED API HELPER WITH CSRF PROTECTION
  // =====================================================

  const adminFetch = useCallback(
    async (
      url: string,
      options: RequestInit = {}
    ): Promise<Response> => {
      const method = (options.method || "GET").toUpperCase();
      const headers = new Headers(options.headers);

      if (!["GET", "HEAD", "OPTIONS"].includes(method)) {
        const csrfResponse = await fetch(
          `${AUTH_URL}/csrf-token`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const csrfResult = await csrfResponse.json();

        if (!csrfResponse.ok || !csrfResult.csrfToken) {
          throw new Error(
            "Unable to obtain CSRF token. Please try again."
          );
        }

        headers.set("x-csrf-token", csrfResult.csrfToken);
      }

      const response = await fetch(url, {
        ...options,
        headers,
        credentials: "include",
      });

      if (response.status === 401) {
        navigate("/admin/login", { replace: true });

        throw new Error(
          "Your session has expired. Please log in again."
        );
      }

      return response;
    },
    [navigate]
  );

  // =====================================================
  // STATES
  // =====================================================

  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [contactEnquiries, setContactEnquiries] = useState<ContactEnquiry[]>([]);

  const [contactLoading, setContactLoading] = useState(true);
  const [contactError, setContactError] = useState("");
  const [contactSearch, setContactSearch] = useState("");
  const [contactStatus, setContactStatus] = useState("ALL");
  const [contactPage, setContactPage] = useState(1);
  const [contactTotalPages, setContactTotalPages] = useState(1);
  const [contactTotalRecords, setContactTotalRecords] = useState(0);

  const [demoBookings, setDemoBookings] = useState<DemoBooking[]>([]);
  const [demoLoading, setDemoLoading] = useState(true);
  const [demoError, setDemoError] = useState("");
  const [demoSearch, setDemoSearch] = useState("");
  const [demoStatus, setDemoStatus] = useState("ALL");
  const [demoPage, setDemoPage] = useState(1);
  const [demoTotalPages, setDemoTotalPages] = useState(1);
  const [demoTotalRecords, setDemoTotalRecords] = useState(0);
  const [updatingDemoId, setUpdatingDemoId] = useState<string | null>(null);

  const [updatingContactId, setUpdatingContactId] = useState<string | null>(null);
  const [expandedContactId, setExpandedContactId] = useState<string | null>(null);

  const [stats, setStats] = useState<EnquiryStats>(EMPTY_STATS);
  const [analytics, setAnalytics] = useState<AnalyticsItem[]>([]);
  const [ebookStats, setEbookStats] = useState<EbookStats[]>([]);

  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [analyticsLoading, setAnalyticsLoading] = useState(true);
  const [ebookStatsLoading, setEbookStatsLoading] = useState(true);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);

  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // =====================================================
  // 1. FETCH E-BOOK ENQUIRIES
  // =====================================================

  const fetchEnquiries = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({
        page: String(page),
        limit: "10",
      });

      if (search.trim()) {
        params.append("search", search.trim());
      }

      if (status !== "ALL") {
        params.append("status", status);
      }

      const response = await adminFetch(
        `${API_URL}?${params.toString()}`,
        { method: "GET" }
      );

      const result: EnquiryResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error("Unable to fetch enquiries.");
      }

      setEnquiries(result.data);
      setTotalRecords(result.pagination.totalRecords);
      setTotalPages(Math.max(1, result.pagination.totalPages));
    } catch (err) {
      console.error("Enquiry fetch error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, [page, search, status, adminFetch]);

  // =====================================================
  // 2. FETCH CONTACT ENQUIRIES
  // =====================================================

  const fetchContactEnquiries = useCallback(async () => {
    try {
      setContactLoading(true);
      setContactError("");

      const params = new URLSearchParams({
        page: String(contactPage),
        limit: "10",
      });

      if (contactSearch.trim()) {
        params.append("search", contactSearch.trim());
      }

      if (contactStatus !== "ALL") {
        params.append("status", contactStatus);
      }

      const response = await adminFetch(
        `${CONTACT_API_URL}?${params.toString()}`,
        { method: "GET" }
      );

      const result: ContactEnquiryResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error("Unable to fetch contact enquiries.");
      }

      setContactEnquiries(result.enquiries || []);
      setContactTotalRecords(result.pagination?.total || 0);
      setContactTotalPages(
        Math.max(1, result.pagination?.totalPages || 1)
      );
    } catch (err) {
      console.error("Contact enquiry fetch error:", err);

      setContactError(
        err instanceof Error
          ? err.message
          : "Unable to fetch contact enquiries."
      );
    } finally {
      setContactLoading(false);
    }
  }, [contactPage, contactSearch, contactStatus, adminFetch]);

  // =====================================================
  // 3. FETCH DEMO BOOKINGS
  // =====================================================

  const fetchDemoBookings = useCallback(async () => {
    try {
      setDemoLoading(true);
      setDemoError("");

      const params = new URLSearchParams({
        page: String(demoPage),
        limit: "10",
      });

      if (demoSearch.trim()) params.append("search", demoSearch.trim());
      if (demoStatus !== "ALL") params.append("status", demoStatus);

      const response = await adminFetch(
        `${DEMO_API_URL}?${params.toString()}`,
        { method: "GET" }
      );

      const result: DemoBookingResponse = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to fetch demo bookings.");
      }

      setDemoBookings(result.bookings || []);
      setDemoTotalRecords(result.pagination?.total || 0);
      setDemoTotalPages(Math.max(1, result.pagination?.totalPages || 1));
    } catch (err) {
      console.error("Demo booking fetch error:", err);
      setDemoError(err instanceof Error ? err.message : "Unable to fetch demo bookings.");
    } finally {
      setDemoLoading(false);
    }
  }, [demoPage, demoSearch, demoStatus, adminFetch]);

  // =====================================================
  // 4. FETCH DASHBOARD STATISTICS
  // =====================================================

  const fetchStats = useCallback(async () => {
    try {
      setStatsLoading(true);

      const response = await adminFetch(`${API_URL}/stats`, {
        method: "GET",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error("Unable to fetch dashboard statistics.");
      }

      setStats(result.data);
    } catch (err) {
      console.error("Statistics fetch error:", err);
    } finally {
      setStatsLoading(false);
    }
  }, [adminFetch]);

  // =====================================================
  // 4. FETCH DAILY ENQUIRY ANALYTICS
  // =====================================================

  const fetchAnalytics = useCallback(async () => {
    try {
      setAnalyticsLoading(true);

      const response = await adminFetch(`${API_URL}/analytics`, {
        method: "GET",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error("Unable to fetch enquiry analytics.");
      }

      setAnalytics(result.data);
    } catch (err) {
      console.error("Analytics fetch error:", err);
    } finally {
      setAnalyticsLoading(false);
    }
  }, [adminFetch]);

  // =====================================================
  // 5. FETCH E-BOOK-WISE ENQUIRY STATISTICS
  // =====================================================

  const fetchEbookStats = useCallback(async () => {
    try {
      setEbookStatsLoading(true);

      const response = await adminFetch(
        `${API_URL}/ebook-stats`,
        { method: "GET" }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error("Unable to fetch e-book statistics.");
      }

      setEbookStats(result.data);
    } catch (err) {
      console.error("E-book statistics error:", err);
    } finally {
      setEbookStatsLoading(false);
    }
  }, [adminFetch]);

  // =====================================================
  // 6. INITIAL DATA FETCHING
  // =====================================================

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  useEffect(() => {
    fetchContactEnquiries();
  }, [fetchContactEnquiries]);

  useEffect(() => {
    fetchDemoBookings();
  }, [fetchDemoBookings]);

  useEffect(() => {
    fetchStats();
    fetchAnalytics();
    fetchEbookStats();
  }, [fetchStats, fetchAnalytics, fetchEbookStats]);

  // =====================================================
  // 7. UPDATE E-BOOK ENQUIRY STATUS
  // =====================================================

  const updateStatus = async (
    id: string,
    newStatus: string
  ) => {
    try {
      setUpdatingId(id);

      const response = await adminFetch(
        `${API_URL}/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to update status."
        );
      }

      await Promise.all([
        fetchEnquiries(),
        fetchStats(),
        fetchAnalytics(),
        fetchEbookStats(),
      ]);
    } catch (err) {
      console.error("Status update error:", err);

      alert(
        err instanceof Error
          ? err.message
          : "Unable to update status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // =====================================================
  // 8. UPDATE CONTACT ENQUIRY STATUS
  // =====================================================

  const updateContactStatus = async (
    id: string,
    newStatus: string
  ) => {
    try {
      setUpdatingContactId(id);

      const response = await adminFetch(
        `${CONTACT_API_URL}/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to update contact enquiry status."
        );
      }

      await fetchContactEnquiries();
    } catch (err) {
      console.error("Contact status update error:", err);

      alert(
        err instanceof Error
          ? err.message
          : "Unable to update contact enquiry status."
      );
    } finally {
      setUpdatingContactId(null);
    }
  };

  // =====================================================
  // 9. UPDATE DEMO BOOKING STATUS
  // =====================================================

  const updateDemoStatus = async (id: string, newStatus: string) => {
    try {
      setUpdatingDemoId(id);
      const response = await adminFetch(`${DEMO_API_URL}/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to update demo booking status.");
      }
      await fetchDemoBookings();
    } catch (err) {
      console.error("Demo booking status update error:", err);
      alert(err instanceof Error ? err.message : "Unable to update demo booking status.");
    } finally {
      setUpdatingDemoId(null);
    }
  };

  // =====================================================
  // 10. ADMIN LOGOUT
  // =====================================================

  const handleLogout = async () => {
    if (logoutLoading) return;

    try {
      setLogoutLoading(true);

      const response = await adminFetch(`${AUTH_URL}/logout`, {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Unable to log out.");
      }

      navigate("/admin/login", { replace: true });
    } catch (err) {
      console.error("Logout error:", err);

      alert(
        err instanceof Error
          ? err.message
          : "Unable to log out. Please try again."
      );
    } finally {
      setLogoutLoading(false);
    }
  };

  // =====================================================
  // 10. SEARCH AND FILTER HANDLERS
  // =====================================================

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleStatusFilter = (value: string) => {
    setStatus(value);
    setPage(1);
  };

  // =====================================================
  // 11. DATE FORMATTING
  // =====================================================

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatChartDate = (date: string) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
      }
    );
  };

  // =====================================================
  // 12. REFRESH ALL DASHBOARD DATA
  // =====================================================

  const refreshDashboard = async () => {
    await Promise.all([
      fetchEnquiries(),
      fetchContactEnquiries(),
      fetchDemoBookings(),
      fetchStats(),
      fetchAnalytics(),
      fetchEbookStats(),
    ]);
  };

  // =====================================================
  // 13. EXPORT FILTERED ENQUIRIES AS CSV
  // =====================================================

  const exportCsv = async () => {
    try {
      setExportLoading(true);

      const params = new URLSearchParams();

      if (search.trim()) {
        params.append("search", search.trim());
      }

      if (status !== "ALL") {
        params.append("status", status);
      }

      const queryString = params.toString();

      const exportUrl = queryString
        ? `${API_URL}/export?${queryString}`
        : `${API_URL}/export`;

      const response = await adminFetch(exportUrl, {
        method: "GET",
      });

      if (!response.ok) {
        let message = "Unable to export enquiries.";

        try {
          const result = await response.json();
          message = result.message || message;
        } catch {
          // Keep default message
        }

        throw new Error(message);
      }

      const csvBlob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(csvBlob);
      const link = document.createElement("a");

      link.href = downloadUrl;
      link.download = `nextleap-enquiries-${new Date()
        .toISOString()
        .slice(0, 10)}.csv`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(downloadUrl);
    } catch (err) {
      console.error("CSV export error:", err);

      alert(
        err instanceof Error
          ? err.message
          : "Unable to export enquiries. Please try again."
      );
    } finally {
      setExportLoading(false);
    }
  };

  // =====================================================
  // 14. STATISTICS CARDS DATA
  // =====================================================

  const statCards = [
    {
      title: "Total Enquiries",
      value: stats.total,
      icon: "◈",
      className: "total-card",
      description: "All received enquiries",
    },
    {
      title: "New Enquiries",
      value: stats.new,
      icon: "✦",
      className: "new-card",
      description: "Awaiting follow-up",
    },
    {
      title: "Contacted",
      value: stats.contacted,
      icon: "↗",
      className: "contacted-card",
      description: "Follow-up initiated",
    },
    {
      title: "Converted",
      value: stats.converted,
      icon: "✓",
      className: "converted-card",
      description: "Successfully converted",
    },
    {
      title: "Closed",
      value: stats.closed,
      icon: "×",
      className: "closed-card",
      description: "Closed enquiries",
    },
  ];

    // =====================================================
  // 15. JSX
  // =====================================================

  return (
    <div className="admin-dashboard">

      {/* SIDEBAR */}

      <aside className="admin-sidebar">
        <div className="admin-logo">
          <span>NextLeap.</span>
          <small>ADMIN CONSOLE</small>
        </div>

        <div className="admin-sidebar-section">
          <span className="sidebar-label">WORKSPACE</span>

          <nav className="admin-nav">
            <div className="admin-nav-item active">
              <span className="nav-icon">▦</span>
              <span>Enquiries</span>
              <span className="nav-count">
                {totalRecords + contactTotalRecords + demoTotalRecords}
              </span>
            </div>
          </nav>
        </div>

        {/* ADMIN PROFILE AND LOGOUT */}

        <div className="admin-sidebar-bottom">
          <div className="admin-profile">
            <div className="admin-avatar">A</div>

            <div>
              <strong>Administrator</strong>
              <span>NextLeap Admin</span>
            </div>
          </div>

          <button
            className="admin-logout-button"
            onClick={handleLogout}
            disabled={logoutLoading}
          >
            <span>↪</span>
            {logoutLoading ? "Logging out..." : "Logout"}
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}

      <main className="admin-main">

        {/* HEADER */}

        <header className="admin-header">
          <div className="admin-heading">
            <div className="admin-breadcrumb">
              Workspace <span>/</span> Enquiries
            </div>

            <h1>Enquiry Management</h1>

            <p>
              Monitor, manage and track your e-book and contact enquiries.
            </p>
          </div>

          <div className="admin-header-actions">
            <button
              className="refresh-button"
              onClick={refreshDashboard}
              disabled={
                loading ||
                contactLoading ||
                demoLoading ||
                statsLoading ||
                analyticsLoading ||
                ebookStatsLoading
              }
            >
              <span className="refresh-icon">↻</span>
              Refresh Data
            </button>

            <button
              className="refresh-button"
              onClick={exportCsv}
              disabled={exportLoading}
            >
              {exportLoading ? "Exporting..." : "↓ Export CSV"}
            </button>
          </div>
        </header>

        {/* STATISTICS CARDS */}

        <section className="admin-summary">
          {statCards.map((card) => (
            <div
              className={`summary-card ${card.className}`}
              key={card.title}
            >
              <div className="summary-top">
                <span className="summary-title">
                  {card.title}
                </span>

                <span className="summary-icon">
                  {card.icon}
                </span>
              </div>

              <h2>
                {statsLoading
                  ? "—"
                  : card.value.toLocaleString("en-IN")}
              </h2>

              <p className="summary-description">
                {card.description}
              </p>
            </div>
          ))}
        </section>

        {/* DAILY ENQUIRY ANALYTICS */}

        <section className="analytics-card">
          <div className="analytics-header">
            <div>
              <h2>Enquiry Overview</h2>
              <p>
                Daily enquiries received over the last 30 days
              </p>
            </div>

            <span className="analytics-period">
              LAST 30 DAYS
            </span>
          </div>

          {analyticsLoading ? (
            <div className="analytics-message">
              <div className="loading-spinner"></div>
              Loading analytics...
            </div>
          ) : analytics.length === 0 ? (
            <div className="analytics-message">
              No analytics data available.
            </div>
          ) : (
            <div className="analytics-chart">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={analytics}
                  margin={{
                    top: 15,
                    right: 20,
                    left: 0,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid
                    stroke="#26354b"
                    strokeDasharray="4 4"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="date"
                    tickFormatter={formatChartDate}
                    stroke="#64748b"
                    tick={{
                      fill: "#94a3b8",
                      fontSize: 10,
                    }}
                    tickLine={false}
                    axisLine={false}
                    interval={4}
                  />

                  <YAxis
                    allowDecimals={false}
                    stroke="#64748b"
                    tick={{
                      fill: "#94a3b8",
                      fontSize: 10,
                    }}
                    tickLine={false}
                    axisLine={false}
                    width={35}
                  />

                  <Tooltip
                    labelFormatter={(label) =>
                      formatDate(String(label))
                    }
                    formatter={(value) => [
                      `${value} enquiries`,
                      "Enquiries",
                    ]}
                    contentStyle={{
                      backgroundColor: "#172338",
                      border: "1px solid #334155",
                      borderRadius: "10px",
                      color: "#ffffff",
                      fontSize: "12px",
                    }}
                    labelStyle={{
                      color: "#93c5fd",
                      marginBottom: "5px",
                    }}
                  />

                  <Line
                    type="monotone"
                    dataKey="enquiries"
                    name="Enquiries"
                    stroke="#60a5fa"
                    strokeWidth={3}
                    dot={false}
                    activeDot={{
                      r: 6,
                      fill: "#60a5fa",
                      stroke: "#ffffff",
                      strokeWidth: 2,
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>

        {/* E-BOOK PERFORMANCE ANALYTICS */}

        <section className="analytics-card ebook-analytics-card">
          <div className="analytics-header">
            <div>
              <h2>E-book Performance</h2>
              <p>
                Enquiries received for each e-book
              </p>
            </div>

            <span className="analytics-period">
              ALL E-BOOKS
            </span>
          </div>

          {ebookStatsLoading ? (
            <div className="analytics-message">
              <div className="loading-spinner"></div>
              Loading e-book statistics...
            </div>
          ) : ebookStats.length === 0 ? (
            <div className="analytics-message">
              No e-books found.
            </div>
          ) : (
            <>
              <div className="ebook-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={ebookStats}
                    margin={{
                      top: 15,
                      right: 20,
                      left: 0,
                      bottom: 10,
                    }}
                  >
                    <CartesianGrid
                      stroke="#26354b"
                      strokeDasharray="4 4"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="ebookTitle"
                      stroke="#64748b"
                      tick={{
                        fill: "#94a3b8",
                        fontSize: 11,
                      }}
                      tickLine={false}
                      axisLine={false}
                      interval={0}
                    />

                    <YAxis
                      allowDecimals={false}
                      stroke="#64748b"
                      tick={{
                        fill: "#94a3b8",
                        fontSize: 10,
                      }}
                      tickLine={false}
                      axisLine={false}
                    />

                    <Tooltip
                      cursor={{
                        fill: "rgba(96,165,250,0.06)",
                      }}
                      formatter={(value) => [
                        `${value} enquiries`,
                        "Total Enquiries",
                      ]}
                      contentStyle={{
                        backgroundColor: "#172338",
                        border: "1px solid #334155",
                        borderRadius: "10px",
                        color: "#ffffff",
                        fontSize: "12px",
                      }}
                    />

                    <Bar
                      dataKey="totalEnquiries"
                      name="Enquiries"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={65}
                    >
                      {ebookStats.map((item, index) => (
                        <Cell
                          key={item.ebookId}
                          fill={
                            CHART_COLORS[
                              index % CHART_COLORS.length
                            ]
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            
              {/* E-BOOK RANKING LIST */}

              <div className="ebook-performance-list">
                {ebookStats.map((ebook, index) => (
                  <div
                    className="ebook-performance-item"
                    key={ebook.ebookId}
                  >
                    <div className="ebook-performance-name">
                      <span className="ebook-rank">
                        #{index + 1}
                      </span>

                      <strong>
                        {ebook.ebookTitle}
                      </strong>
                    </div>

                    <span className="ebook-enquiry-count">
                      {ebook.totalEnquiries} enquiries
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
          </section>
                {/* E-BOOK ENQUIRY MANAGEMENT TABLE */}

        <section className="admin-content-card">
          <div className="admin-content-heading">
            <div>
              <h2>All E-book Enquiries</h2>
              <p>
                View and manage customer e-book enquiries.
              </p>
            </div>

            <div className="live-indicator">
              <span className="live-dot"></span>
              DATABASE CONNECTED
            </div>
          </div>

          {/* SEARCH AND FILTERS */}

          <div className="admin-filters">
            <div className="search-wrapper">
              <span className="search-icon">⌕</span>

              <input
                type="text"
                placeholder="Search by name, email or phone..."
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
              />
            </div>

            <select
              value={status}
              onChange={(e) => handleStatusFilter(e.target.value)}
            >
              <option value="ALL">All Statuses</option>
              <option value="NEW">New</option>
              <option value="CONTACTED">Contacted</option>
              <option value="CONVERTED">Converted</option>
              <option value="CLOSED">Closed</option>
            </select>
          </div>

          {error && (
            <div className="admin-error">
              {error}
            </div>
          )}

          {/* E-BOOK TABLE */}

          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>CUSTOMER</th>
                  <th>PHONE</th>
                  <th>E-BOOK</th>
                  <th>DATE SUBMITTED</th>
                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5}>
                      <div className="table-message">
                        <div className="loading-spinner"></div>
                        Loading enquiries...
                      </div>
                    </td>
                  </tr>
                ) : enquiries.length === 0 ? (
                  <tr>
                    <td colSpan={5}>
                      <div className="table-message">
                        No enquiries found.
                      </div>
                    </td>
                  </tr>
                ) : (
                  enquiries.map((enquiry) => (
                    <tr key={enquiry.id}>
                      <td>
                        <div className="customer-cell">
                          <strong>{enquiry.fullName}</strong>
                          <span>{enquiry.email}</span>
                        </div>
                      </td>

                      <td>{enquiry.phone}</td>

                      <td>
                        <span className="ebook-name">
                          {enquiry.ebook?.title || "—"}
                        </span>
                      </td>

                      <td>
                        {formatDate(enquiry.createdAt)}
                      </td>

                      <td>
                        <select
                          className={`status-select status-${enquiry.status.toLowerCase()}`}
                          value={enquiry.status}
                          disabled={updatingId === enquiry.id}
                          onChange={(e) =>
                            updateStatus(enquiry.id, e.target.value)
                          }
                        >
                          <option value="NEW">New</option>
                          <option value="CONTACTED">Contacted</option>
                          <option value="CONVERTED">Converted</option>
                          <option value="CLOSED">Closed</option>
                        </select>

                        {updatingId === enquiry.id && (
                          <span className="updating-label">
                            Updating...
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* E-BOOK PAGINATION */}

          <div className="admin-pagination">
            <span>
              Showing {enquiries.length} of {totalRecords} enquiries
            </span>

            <div className="pagination-controls">
              <button
                className="pagination-button"
                disabled={page <= 1 || loading}
                onClick={() => setPage((current) => current - 1)}
              >
                Previous
              </button>

              <span className="page-number">
                {page} / {totalPages}
              </span>

              <button
                className="pagination-button"
                disabled={page >= totalPages || loading}
                onClick={() => setPage((current) => current + 1)}
              >
                Next
              </button>
            </div>
          </div>
        </section>

        {/* CONTACT ENQUIRY MANAGEMENT */}

        <section className="admin-content-card contact-enquiries-card">
          <div className="admin-content-heading">
            <div>
              <h2>Contact Us Enquiries</h2>
              <p>
                View and manage consultation requests submitted
                through the Contact Us page.
              </p>
            </div>

            <div className="live-indicator">
              <span className="live-dot"></span>
              {contactTotalRecords} CONTACT ENQUIRIES
            </div>
          </div>

          {/* CONTACT SEARCH AND FILTERS */}

          <div className="admin-filters">
            <div className="search-wrapper">
              <span className="search-icon">⌕</span>

              <input
                type="text"
                placeholder="Search by name, email, phone or course..."
                value={contactSearch}
                onChange={(e) => {
                  setContactSearch(e.target.value);
                  setContactPage(1);
                }}
              />
            </div>

            <select
              value={contactStatus}
              onChange={(e) => {
                setContactStatus(e.target.value);
                setContactPage(1);
              }}
            >
              <option value="ALL">All Statuses</option>
              <option value="NEW">New</option>
              <option value="CONTACTED">Contacted</option>
              <option value="CONVERTED">Converted</option>
              <option value="CLOSED">Closed</option>
            </select>
          </div>

          {contactError && (
            <div className="admin-error">
              {contactError}
            </div>
          )}

          {/* CONTACT ENQUIRY TABLE */}

          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>CUSTOMER</th>
                  <th>COURSE</th>
                  <th>PHONE</th>
                  <th>DATE SUBMITTED</th>
                  <th>STATUS</th>
                  <th>DETAILS</th>
                </tr>
              </thead>

              <tbody>
                {contactLoading ? (
                  <tr>
                    <td colSpan={6}>
                      <div className="table-message">
                        <div className="loading-spinner"></div>
                        Loading contact enquiries...
                      </div>
                    </td>
                  </tr>
                ) : contactEnquiries.length === 0 ? (
                  <tr>
                    <td colSpan={6}>
                      <div className="table-message">
                        No contact enquiries found.
                      </div>
                    </td>
                  </tr>
                ) : (
                  contactEnquiries.map((enquiry) => (
                    <Fragment key={enquiry.id}>
                      <tr>
                        <td>
                          <div className="customer-cell">
                            <strong>{enquiry.name}</strong>
                            <span>{enquiry.email}</span>
                          </div>
                        </td>

                        <td>
                          <span className="ebook-name">
                            {enquiry.course}
                          </span>
                        </td>

                        <td>{enquiry.phone || "—"}</td>

                        <td>
                          {formatDate(enquiry.createdAt)}
                        </td>

                        <td>
                          <select
                            className={`status-select status-${enquiry.status.toLowerCase()}`}
                            value={enquiry.status}
                            disabled={updatingContactId === enquiry.id}
                            onChange={(e) =>
                              updateContactStatus(
                                enquiry.id,
                                e.target.value
                              )
                            }
                          >
                            <option value="NEW">New</option>
                            <option value="CONTACTED">Contacted</option>
                            <option value="CONVERTED">Converted</option>
                            <option value="CLOSED">Closed</option>
                          </select>

                          {updatingContactId === enquiry.id && (
                            <span className="updating-label">
                              Updating...
                            </span>
                          )}
                        </td>

                        <td>
                          <button
                            type="button"
                            className="pagination-button"
                            onClick={() =>
                              setExpandedContactId(
                                expandedContactId === enquiry.id
                                  ? null
                                  : enquiry.id
                              )
                            }
                          >
                            {expandedContactId === enquiry.id
                              ? "Hide"
                              : "View"}
                          </button>
                        </td>
                      </tr>

                      {expandedContactId === enquiry.id && (
                        <tr>
                          <td colSpan={6}>
                            <div className="contact-enquiry-details">
                              <strong>Customer concern</strong>

                              <p
                                style={{
                                  whiteSpace: "pre-wrap",
                                  marginTop: "8px",
                                }}
                              >
                                {enquiry.concern}
                              </p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* CONTACT ENQUIRY PAGINATION */}

          <div className="admin-pagination">
            <span>
              Showing {contactEnquiries.length} of{" "}
              {contactTotalRecords} contact enquiries
            </span>

            <div className="pagination-controls">
              <button
                className="pagination-button"
                disabled={contactPage <= 1 || contactLoading}
                onClick={() =>
                  setContactPage((current) => current - 1)
                }
              >
                Previous
              </button>

              <span className="page-number">
                {contactPage} / {contactTotalPages}
              </span>

              <button
                className="pagination-button"
                disabled={
                  contactPage >= contactTotalPages ||
                  contactLoading
                }
                onClick={() =>
                  setContactPage((current) => current + 1)
                }
              >
                Next
              </button>
            </div>
          </div>
        </section>

        {/* DEMO BOOKING MANAGEMENT */}

        <section className="admin-content-card demo-bookings-card">
          <div className="admin-content-heading">
            <div>
              <h2>Demo Class Bookings</h2>
              <p>View and manage school tuition and language course demo requests.</p>
            </div>
            <div className="live-indicator">
              <span className="live-dot"></span>
              {demoTotalRecords} DEMO BOOKINGS
            </div>
          </div>

          <div className="admin-filters">
            <div className="search-wrapper">
              <span className="search-icon">⌕</span>
              <input
                type="text"
                placeholder="Search name, email, phone, class, subject or language..."
                value={demoSearch}
                onChange={(e) => {
                  setDemoSearch(e.target.value);
                  setDemoPage(1);
                }}
              />
            </div>
            <select
              value={demoStatus}
              onChange={(e) => {
                setDemoStatus(e.target.value);
                setDemoPage(1);
              }}
            >
              <option value="ALL">All Statuses</option>
              <option value="NEW">New</option>
              <option value="CONTACTED">Contacted</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>

          {demoError && <div className="admin-error">{demoError}</div>}

          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>BOOKING TYPE</th>
                  <th>NAME / EMAIL</th>
                  <th>PHONE</th>
                  <th>COURSE DETAILS</th>
                  <th>DATE BOOKED</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {demoLoading ? (
                  <tr>
                    <td colSpan={6}>
                      <div className="table-message">
                        <div className="loading-spinner"></div>
                        Loading demo bookings...
                      </div>
                    </td>
                  </tr>
                ) : demoBookings.length === 0 ? (
                  <tr>
                    <td colSpan={6}>
                      <div className="table-message">No demo bookings found.</div>
                    </td>
                  </tr>
                ) : (
                  demoBookings.map((booking) => {
                    const isLanguageBooking =
                      booking.courseType?.toUpperCase() === "LANGUAGE" ||
                      Boolean(booking.language);

                    return (
                      <tr key={booking.id}>
                        <td>
                          <span className="ebook-name">
                            {isLanguageBooking ? "Language Course" : "School Tuition"}
                          </span>
                        </td>
                        <td>
                          <div className="customer-cell">
                            <strong>{booking.parentName || "—"}</strong>
                            <span>{booking.email || "—"}</span>
                          </div>
                        </td>
                        <td>{booking.phone || "—"}</td>
                        <td>
                          {isLanguageBooking ? (
                            <div className="customer-cell">
                              <strong>{booking.language || "Language not specified"}</strong>
                              <span>Goal: {booking.goal || "—"}</span>
                              <span>Level: {booking.level || "—"}</span>
                              <span>Batch: {booking.preferredBatch || booking.batch || "—"}</span>
                            </div>
                          ) : (
                            <div className="customer-cell">
                              <strong>{booking.subject || "Subject not specified"}</strong>
                              <span>Class: {booking.childClass || "—"}</span>
                              <span>Board: {booking.board || "—"}</span>
                            </div>
                          )}
                        </td>
                        <td>{formatDate(booking.createdAt)}</td>
                        <td>
                          <select
                            className={`status-select status-${booking.status.toLowerCase()}`}
                            value={booking.status}
                            disabled={updatingDemoId === booking.id}
                            onChange={(e) => updateDemoStatus(booking.id, e.target.value)}
                          >
                            <option value="NEW">New</option>
                            <option value="CONTACTED">Contacted</option>
                            <option value="CONFIRMED">Confirmed</option>
                            <option value="COMPLETED">Completed</option>
                            <option value="CANCELLED">Cancelled</option>
                          </select>
                          {updatingDemoId === booking.id && (
                            <span className="updating-label">Updating...</span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="admin-pagination">
            <span>Showing {demoBookings.length} of {demoTotalRecords} demo bookings</span>
            <div className="pagination-controls">
              <button
                className="pagination-button"
                disabled={demoPage <= 1 || demoLoading}
                onClick={() => setDemoPage((current) => current - 1)}
              >
                Previous
              </button>
              <span className="page-number">{demoPage} / {demoTotalPages}</span>
              <button
                className="pagination-button"
                disabled={demoPage >= demoTotalPages || demoLoading}
                onClick={() => setDemoPage((current) => current + 1)}
              >
                Next
              </button>
            </div>
          </div>
        </section>

        {/* FOOTER */}

        <footer className="admin-footer">
          <span>NextLeap Admin Console</span>
          <span>Enquiry Management System</span>
        </footer>

      </main>
    </div>
  );
}

export default EnquiryDashboard;
