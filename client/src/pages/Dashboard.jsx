import { useEffect, useState, useCallback } from "react";
import {
  BriefcaseBusiness,
  Send,
  ClipboardCheck,
  CalendarCheck,
  Trophy,
  XCircle,
  Plus,
  Search,
  RefreshCw,
  TrendingUp,
} from "lucide-react";
import { Toaster, toast } from "react-hot-toast";

import { useAuth } from "../context/useAuth";
import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import ApplicationForm from "../components/ApplicationForm";
import ApplicationTable from "../components/ApplicationTable";
import StatusChart from "../components/StatusChart";
import DeleteModal from "../components/DeleteModal";
const currentYear = new Date().getFullYear();

export default function Dashboard() {
  const { user, logout } = useAuth();

  const [activeTab, setActiveTab] = useState("overview");
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [deletingApplication, setDeletingApplication] = useState(null);

  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

    // Error handling

  const handleError = useCallback((err, fallback) => {
    if (err.response?.status === 401) {
      logout();
      return "Session expired. Please sign in again.";
    }

    return (
      err.response?.data?.errors?.[0]?.message ||
      err.response?.data?.message ||
      fallback
    );
  }, [logout]);

  // Fetch applications when dashboard loads

  useEffect(() => {
    const controller = new AbortController();

    const loadApplications = async () => {
      try {
        const response = await api.get("/applications", {
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setApplications(response.data.applications);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            handleError(err, "Unable to load applications.")
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadApplications();

    return () => controller.abort();
  }, [handleError]);

  // Retry fetching applications

  const fetchApplications = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/applications");
      setApplications(response.data.applications);
    } catch (err) {
      setError(
        handleError(err, "Unable to load applications.")
      );
    } finally {
      setLoading(false);
    }
  };

  // Reset scroll position when switching pages

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [activeTab]);

  // Application form controls

  const openAddForm = () => {
    setEditingApplication(null);
    setShowForm(true);
  };

  const openEditForm = (application) => {
    setEditingApplication(application);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingApplication(null);
  };

  // Create and update applications

  const handleSave = async (formData) => {
    setSaving(true);

    try {
      if (editingApplication) {
        const response = await api.put(
          `/applications/${editingApplication._id}`,
          formData
        );

        setApplications((previous) =>
          previous.map((item) =>
            item._id === editingApplication._id
              ? response.data.application
              : item
          )
        );

        toast.success("Application updated successfully!");
      } else {
        const response = await api.post(
          "/applications",
          formData
        );

        setApplications((previous) => [
          response.data.application,
          ...previous,
        ]);

        toast.success("Application added successfully!");
      }

      closeForm();
    } catch (err) {
      toast.error(
        handleError(err, "Unable to save application.")
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete application

  const handleDelete = async () => {
    if (!deletingApplication) return;

    setDeleting(true);

    try {
      await api.delete(
        `/applications/${deletingApplication._id}`
      );

      setApplications((previous) =>
        previous.filter(
          (item) => item._id !== deletingApplication._id
        )
      );

      setDeletingApplication(null);

      toast.success("Application deleted successfully!");
    } catch (err) {
      toast.error(
        handleError(err, "Unable to delete application.")
      );
    } finally {
      setDeleting(false);
    }
  };

  // Calculate statistics

  const countStatus = (status) =>
    applications.filter(
      (item) => item.status === status
    ).length;

  const statistics = [
    {
      title: "Total Applications",
      value: applications.length,
      icon: BriefcaseBusiness,
      color: "purple",
      description: "All tracked opportunities",
    },
    {
      title: "Applied",
      value: countStatus("Applied"),
      icon: Send,
      color: "indigo",
      description: "Applications submitted",
    },
    {
      title: "Assessments",
      value: countStatus("Assessment"),
      icon: ClipboardCheck,
      color: "orange",
      description: "Assessment stage",
    },
    {
      title: "Interviews",
      value: countStatus("Interview"),
      icon: CalendarCheck,
      color: "blue",
      description: "Interview stage",
    },
    {
      title: "Offers",
      value: countStatus("Offer"),
      icon: Trophy,
      color: "green",
      description: "Successful opportunities",
    },
    {
      title: "Rejected",
      value: countStatus("Rejected"),
      icon: XCircle,
      color: "red",
      description: "Unsuccessful applications",
    },
  ];

  // Search and filter applications

  const filteredApplications = applications.filter((item) => {
    const query = search.trim().toLowerCase();

    const matchesSearch =
      item.company.toLowerCase().includes(query) ||
      item.position.toLowerCase().includes(query) ||
      (item.location || "").toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "All" ||
      item.status === statusFilter;

    const matchesType =
      typeFilter === "All" ||
      item.jobType === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  // Offer rate calculation

  const offerRate = applications.length
    ? Math.round(
        (countStatus("Offer") / applications.length) * 100
      )
    : 0;

  const activeApplications =
    countStatus("Applied") +
    countStatus("Assessment") +
    countStatus("Interview");

  // Navigate to complete application list

  const viewAllApplications = () => {
    setSearch("");
    setStatusFilter("All");
    setTypeFilter("All");
    setActiveTab("applications");
  };

  return (
    <div className="dashboard-layout">
      <Toaster position="top-right" />

      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="dashboard-main">
        <Navbar activeTab={activeTab} />

        <div className="dashboard-content">

          {/* OVERVIEW WELCOME BANNER */}

          {activeTab === "overview" && (
            <section className="welcome-banner">
              <div>
                <span className="welcome-label">
                  YOUR CAREER JOURNEY
                </span>

                <h1>
                  Welcome back,{" "}
                  {user?.name?.split(" ")[0]}!
                </h1>

                <p>
                  Stay organized, track your progress and turn
                  your applications into opportunities.
                </p>

                <button
                  className="banner-button"
                  onClick={openAddForm}
                >
                  <Plus size={19} />
                  New Application
                </button>
              </div>

              <div className="banner-illustration">
                <TrendingUp
                  size={110}
                  strokeWidth={1.3}
                />
              </div>
            </section>
          )}

          {/* LOADING AND ERROR STATES */}

          {loading ? (
            <div className="loading-state">
              <div className="spinner" />
              <p>Loading your applications...</p>
            </div>
          ) : error ? (
            <div className="error-state">
              <p>{error}</p>

              <button
                className="secondary-button"
                onClick={fetchApplications}
              >
                <RefreshCw size={16} />
                Try again
              </button>
            </div>
          ) : (
            <>

              {/* ANALYTICS PAGE INTRODUCTION */}

              {activeTab === "analytics" && (
                <div className="page-introduction">
                  <span className="page-eyebrow">
                    CAREER INSIGHTS
                  </span>

                  <h1>Understand your progress</h1>

                  <p>
                    Explore your application performance,
                    hiring stages and overall career progress.
                  </p>
                </div>
              )}

              {/* STATISTICS CARDS */}

              {activeTab !== "applications" && (
                <div className="stats-grid">
                  {statistics.map((stat) => (
                    <StatsCard
                      key={stat.title}
                      {...stat}
                    />
                  ))}
                </div>
              )}

              {/* OVERVIEW CAREER SNAPSHOT */}

              {activeTab === "overview" && (
                <div className="overview-grid">

                  <StatusChart
                    applications={applications}
                  />

                  <div className="chart-card overview-summary">
                    <div className="section-heading">
                      <h3>Your Career Snapshot</h3>

                      <p>
                        A quick look at your application journey.
                      </p>
                    </div>

                    <div className="snapshot-row">
                      <span>Active Applications</span>
                      <strong>{activeApplications}</strong>
                    </div>

                    <div className="snapshot-row">
                      <span>Interview Stage</span>
                      <strong>
                        {countStatus("Interview")}
                      </strong>
                    </div>

                    <div className="snapshot-row">
                      <span>Offers Received</span>
                      <strong>
                        {countStatus("Offer")}
                      </strong>
                    </div>

                    <div className="snapshot-row">
                      <span>Offer Rate</span>
                      <strong>{offerRate}%</strong>
                    </div>

                    <button
                      className="secondary-button view-details-button"
                      onClick={() =>
                        setActiveTab("analytics")
                      }
                    >
                      <TrendingUp size={17} />
                      View Detailed Analytics
                    </button>
                  </div>
                </div>
              )}

              {/* OVERVIEW RECENT APPLICATIONS */}

              {activeTab === "overview" && (
                <section className="applications-section">
                  <div className="applications-header">
                    <div>
                      <h2>Recent Applications</h2>

                      <p>
                        Your latest tracked career opportunities.
                      </p>
                    </div>

                    <button
                      className="secondary-button"
                      onClick={viewAllApplications}
                    >
                      View All Applications
                    </button>
                  </div>

                  <ApplicationTable
                    applications={applications.slice(0, 5)}
                    onEdit={openEditForm}
                    onDelete={setDeletingApplication}
                  />

                  <div className="table-footer">
                    Showing{" "}
                    {Math.min(applications.length, 5)}{" "}
                    most recent applications
                  </div>
                </section>
              )}

              {/* APPLICATIONS PAGE */}

              {activeTab === "applications" && (
                <section className="applications-section">

                  <div className="applications-header">
                    <div>
                      <h2>Job Applications</h2>

                      <p>
                        Manage and track all your career
                        opportunities.
                      </p>
                    </div>

                    <button
                      className="primary-button add-button"
                      onClick={openAddForm}
                    >
                      <Plus size={19} />
                      Add Application
                    </button>
                  </div>

                  {/* Search and Filters */}

                  <div className="filter-bar">

                    <div className="search-box">
                      <Search size={19} />

                      <input
                        placeholder="Search company, position or location..."
                        aria-label="Search applications"
                        value={search}
                        onChange={(e) =>
                          setSearch(e.target.value)
                        }
                      />
                    </div>

                    <select
                      aria-label="Filter by status"
                      value={statusFilter}
                      onChange={(e) =>
                        setStatusFilter(e.target.value)
                      }
                    >
                      <option value="All">
                        All Statuses
                      </option>

                      <option>Applied</option>
                      <option>Assessment</option>
                      <option>Interview</option>
                      <option>Offer</option>
                      <option>Rejected</option>
                      <option>Withdrawn</option>
                    </select>

                    <select
                      aria-label="Filter by job type"
                      value={typeFilter}
                      onChange={(e) =>
                        setTypeFilter(e.target.value)
                      }
                    >
                      <option value="All">
                        All Job Types
                      </option>

                      <option>Full-time</option>
                      <option>Part-time</option>
                      <option>Internship</option>
                      <option>Contract</option>
                    </select>

                  </div>

                  <ApplicationTable
                    applications={filteredApplications}
                    onEdit={openEditForm}
                    onDelete={setDeletingApplication}
                  />

                  <div className="table-footer">
                    Showing {filteredApplications.length} of{" "}
                    {applications.length} applications
                  </div>

                </section>
              )}

              {/* DETAILED ANALYTICS PAGE */}

              {activeTab === "analytics" && (
                <div className="analytics-grid">

                  <StatusChart
                    applications={applications}
                  />

                  <div className="chart-card">

                    <div className="section-heading">
                      <h3>Career Progress</h3>

                      <p>
                        Your application journey at a glance.
                      </p>
                    </div>

                    <div className="progress-highlight">

                      <div className="progress-icon">
                        <Trophy size={30} />
                      </div>

                      <h2>{offerRate}%</h2>
                      <p>Offer rate</p>

                    </div>

                    <div className="progress-list">

                      {[
                        "Applied",
                        "Assessment",
                        "Interview",
                        "Offer",
                        "Rejected",
                        "Withdrawn",
                      ].map((status) => (
                        <div
                          className="progress-item"
                          key={status}
                        >

                          <div className="progress-label">
                            <span>{status}</span>

                            <strong>
                              {countStatus(status)}
                            </strong>
                          </div>

                          <div className="progress-track">

                            <div
                              className={`progress-fill ${status.toLowerCase()}`}
                              style={{
                                width: `${
                                  applications.length
                                    ? (countStatus(status) /
                                        applications.length) *
                                      100
                                    : 0
                                }%`,
                              }}
                            />

                          </div>

                        </div>
                      ))}

                    </div>

                  </div>

                </div>
              )}

            </>
          )}

          {/* FOOTER */}

          <footer className="dashboard-footer">
           © {currentYear} CareerTrack.
            Built for your career journey.
          </footer>

        </div>
      </main>

      {/* ADD AND EDIT APPLICATION MODAL */}

      {showForm && (
        <ApplicationForm
          application={editingApplication}
          onClose={closeForm}
          onSubmit={handleSave}
          saving={saving}
        />
      )}

      {/* DELETE CONFIRMATION MODAL */}

      {deletingApplication && (
        <DeleteModal
          application={deletingApplication}
          onClose={() => setDeletingApplication(null)}
          onConfirm={handleDelete}
          deleting={deleting}
        />
      )}

    </div>
  );
}