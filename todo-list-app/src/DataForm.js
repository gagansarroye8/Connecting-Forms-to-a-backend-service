import { useState } from "react";
import {
  auth,
  db,
  saveFormData, // Import the helper from firebase.js
  getFormData, // Import the helper from firebase.js
} from "./firebase";
import "./DataForm.css";

// Remove the standalone saveFormData and getFormData functions from here.
// They are defined and exported in firebase.js

function DataForm() {
  const [formData, setFormData] = useState({
    subject: "",
    notes: "",
  });
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submissions, setSubmissions] = useState([]);
  const [showSubmissions, setShowSubmissions] = useState(false);

  // Get the current user ID from the auth object
  const userId = auth.currentUser ? auth.currentUser.uid : null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);

    if (!userId) {
      setMessage({
        type: "error",
        text: "You must be signed in to submit a form.",
      });
      setLoading(false);
      return;
    }

    try {
      const docId = await saveFormData(userId, formData);
      setMessage({
        type: "success",
        text: `Form submitted successfully! Document ID: ${docId}`,
      });
      setFormData({ subject: "", notes: "" });
    } catch (error) {
      console.error("Submission Error:", error);
      setMessage({ type: "error", text: "Failed to save form data." });
    } finally {
      setLoading(false);
    }
  };

  const fetchSubmissions = async () => {
    if (!userId) return;
    setLoading(true);
    setMessage(null);
    try {
      const userSubmissions = await getFormData(userId);
      setSubmissions(userSubmissions);
      setShowSubmissions(true);
    } catch (error) {
      console.error("Fetch Error:", error);
      setMessage({ type: "error", text: "Failed to fetch submissions." });
      setSubmissions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleSubmissions = () => {
    if (!showSubmissions) {
      fetchSubmissions();
    } else {
      setShowSubmissions(false);
    }
  };

  return (
    <div className="data-form-container">
      <form onSubmit={handleSubmit} className="data-form">
        <div className="form-group">
          <label htmlFor="subject">Subject:</label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            placeholder="Enter a subject"
          />
        </div>

        <div className="form-group">
          <label htmlFor="notes">Notes:</label>
          <textarea
            id="notes"
            name="notes"
            rows="5"
            value={formData.notes}
            onChange={handleChange}
            required
            placeholder="Write your notes here..."
          ></textarea>
        </div>

        {message && (
          <div className={`form-message ${message.type}`}>{message.text}</div>
        )}

        <button
          type="submit"
          className="submit-button"
          disabled={loading || !userId}
        >
          {loading ? "Submitting..." : "Submit Data"}
        </button>
      </form>

      <div className="submissions-section">
        <button
          onClick={handleToggleSubmissions}
          className="view-button"
          disabled={loading || !userId}
        >
          {showSubmissions ? "Hide Submissions" : "View My Submissions"}
        </button>

        {showSubmissions && (
          <div className="submissions-list">
            <h3>Your Submissions</h3>
            {submissions.length === 0 && !loading && (
              <p>No submissions found.</p>
            )}
            {loading && <p>Loading submissions...</p>}
            <ul>
              {submissions.map((item) => (
                <li key={item.id} className="submission-item">
                  <div className="submission-header">
                    <strong>{item.subject}</strong>
                    <span className="timestamp">
                      {item.timestamp
                        ? new Date(
                            item.timestamp.seconds * 1000
                          ).toLocaleString()
                        : "N/A"}
                    </span>
                  </div>
                  <p>{item.notes}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default DataForm;
