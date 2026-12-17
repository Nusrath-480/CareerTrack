import { useState } from "react";
import { X } from "lucide-react";

// Return today's local date in YYYY-MM-DD format
function getTodayDate() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function ApplicationForm({
  application,
  onClose,
  onSubmit,
  saving,
}) {
  const [form, setForm] = useState(() => ({
    company: application?.company || "",
    position: application?.position || "",
    location: application?.location || "",
    jobType: application?.jobType || "Full-time",
    status: application?.status || "Applied",
    appliedDate:
      application?.appliedDate?.slice(0, 10) ||
      getTodayDate(),
    jobLink: application?.jobLink || "",
    notes: application?.notes || "",
  }));

  const handleChange = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="modal-overlay">
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="form-title"
      >
        <div className="modal-header">
          <div>
            <h2 id="form-title">
              {application ? "Edit Application" : "New Application"}
            </h2>

            <p>Keep track of your next career opportunity.</p>
          </div>

          <button
            className="icon-button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close form"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">

            <div className="form-field">
              <label htmlFor="company">Company *</label>

              <input
                id="company"
                name="company"
                placeholder="e.g. Microsoft"
                value={form.company}
                onChange={handleChange}
                maxLength={100}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="position">Job position *</label>

              <input
                id="position"
                name="position"
                placeholder="e.g. Software Engineer"
                value={form.position}
                onChange={handleChange}
                maxLength={100}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="location">Location</label>

              <input
                id="location"
                name="location"
                placeholder="e.g. Hyderabad"
                value={form.location}
                onChange={handleChange}
                maxLength={100}
              />
            </div>

            <div className="form-field">
              <label htmlFor="jobType">Job type</label>

              <select
                id="jobType"
                name="jobType"
                value={form.jobType}
                onChange={handleChange}
              >
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Internship</option>
                <option>Contract</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="status">Application status</label>

              <select
                id="status"
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option>Applied</option>
                <option>Assessment</option>
                <option>Interview</option>
                <option>Offer</option>
                <option>Rejected</option>
                <option>Withdrawn</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="appliedDate">Applied date</label>

              <input
                id="appliedDate"
                type="date"
                name="appliedDate"
                value={form.appliedDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field full-width">
              <label htmlFor="jobLink">
                Job application link
              </label>

              <input
                id="jobLink"
                type="url"
                name="jobLink"
                placeholder="https://..."
                value={form.jobLink}
                onChange={handleChange}
                maxLength={2048}
              />
            </div>

            <div className="form-field full-width">
              <label htmlFor="notes">Notes</label>

              <textarea
                id="notes"
                name="notes"
                placeholder="Interview details, reminders or important information..."
                rows={4}
                value={form.notes}
                onChange={handleChange}
                maxLength={2000}
              />
            </div>

          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : application
                ? "Save Changes"
                : "Add Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}