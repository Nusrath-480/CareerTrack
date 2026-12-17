import {
  Pencil,
  Trash2,
  ExternalLink,
  BriefcaseBusiness,
} from "lucide-react";

export default function ApplicationTable({
  applications,
  onEdit,
  onDelete,
}) {
  if (applications.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <BriefcaseBusiness size={32} />
        </div>

        <h3>No applications found</h3>
        <p>Add an application or try changing your search filters.</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="application-table">
        <thead>
          <tr>
            <th>Company / Position</th>
            <th>Location</th>
            <th>Job Type</th>
            <th>Status</th>
            <th>Applied Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {applications.map((application) => (
            <tr key={application._id}>
              <td>
                <div className="company-cell">
                  <div className="company-avatar">
                    {application.company.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <strong>{application.company}</strong>
                    <span>{application.position}</span>
                  </div>
                </div>
              </td>

              <td>{application.location || "—"}</td>

              <td>{application.jobType}</td>

              <td>
                <span
                  className={`status-badge ${application.status.toLowerCase()}`}
                >
                  {application.status}
                </span>
              </td>

              <td>
                {new Date(application.appliedDate).toLocaleDateString(
                  "en-IN",
                  {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    timeZone: "UTC",
                  }
                )}
              </td>

              <td>
                <div className="table-actions">
                  {/^https?:\/\//i.test(application.jobLink || "") && (
                    <a
                      href={application.jobLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-button"
                      title="Open job link"
                      aria-label="Open job link"
                    >
                      <ExternalLink size={17} />
                    </a>
                  )}

                  <button
                    className="icon-button edit-button"
                    onClick={() => onEdit(application)}
                    title="Edit application"
                    aria-label={`Edit ${application.company} application`}
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    className="icon-button delete-button"
                    onClick={() => onDelete(application)}
                    title="Delete application"
                    aria-label={`Delete ${application.company} application`}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}