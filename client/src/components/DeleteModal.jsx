import { AlertTriangle } from "lucide-react";

export default function DeleteModal({
  application,
  onClose,
  onConfirm,
  deleting,
}) {
  return (
    <div className="modal-overlay">
      <div
        className="delete-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-title"
      >
        <div className="delete-modal-icon">
          <AlertTriangle size={30} />
        </div>

        <h2 id="delete-title">Delete application?</h2>

        <p>
          Are you sure you want to delete your application for{" "}
          <strong>{application.company}</strong>?
          This action cannot be undone.
        </p>

        <div className="modal-actions">
          <button
            className="secondary-button"
            onClick={onClose}
            disabled={deleting}
          >
            Cancel
          </button>

          <button
            className="danger-button"
            onClick={onConfirm}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete Application"}
          </button>
        </div>
      </div>
    </div>
  );
}