import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import { getComplaintById, updateComplaint } from '../services/complaint.service';

function ComplaintDetails() {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('In Progress');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const fetchComplaint = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getComplaintById(id);
      setComplaint(data);
      setSelectedStatus(data.status === 'Pending' ? 'In Progress' : data.status);
    } catch (err) {
      setError(err.message || 'Failed to load complaint details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchComplaint();
  }, [fetchComplaint]);

  const handleStatusUpdate = async (newStatus) => {
    setUpdating(true);
    setError('');
    setSuccessMessage('');
    try {
      const updated = await updateComplaint(id, { status: newStatus });
      setComplaint(updated);
      setSelectedStatus(updated.status);
      setSuccessMessage(`Complaint status updated to "${updated.status}".`);
    } catch (err) {
      setError(err.message || 'Failed to update complaint status.');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Complaint Details</h1>
          <p className="page-subtitle">Inspect full complaint record and update resolution status.</p>
        </div>
        <Link to="/complaints" className="btn btn-secondary">
          Back to All Complaints
        </Link>
      </div>

      {loading && (
        <div className="card state-box">
          <p>Loading complaint details...</p>
        </div>
      )}

      {!loading && error && !complaint && (
        <div className="alert alert-error">{error}</div>
      )}

      {!loading && complaint && (
        <div className="card">
          {error && <div className="alert alert-error">{error}</div>}
          {successMessage && <div className="alert alert-success">{successMessage}</div>}

          <div className="details-grid">
            <div>
              <div className="detail-item-label">Student Name</div>
              <div className="detail-item-value">{complaint.studentName}</div>
            </div>
            <div>
              <div className="detail-item-label">Roll Number</div>
              <div className="detail-item-value">{complaint.rollNumber}</div>
            </div>
            <div>
              <div className="detail-item-label">Email</div>
              <div className="detail-item-value">{complaint.email}</div>
            </div>
            <div>
              <div className="detail-item-label">Category</div>
              <div className="detail-item-value">{complaint.category}</div>
            </div>
            <div>
              <div className="detail-item-label">Location</div>
              <div className="detail-item-value">{complaint.location}</div>
            </div>
            <div>
              <div className="detail-item-label">Current Status</div>
              <div className="detail-item-value">
                <StatusBadge status={complaint.status} />
              </div>
            </div>
            <div>
              <div className="detail-item-label">Created At</div>
              <div className="detail-item-value">{new Date(complaint.createdAt).toLocaleString()}</div>
            </div>
            <div>
              <div className="detail-item-label">Updated At</div>
              <div className="detail-item-value">{new Date(complaint.updatedAt).toLocaleString()}</div>
            </div>
          </div>

          <div>
            <div className="detail-item-label">Description</div>
            <div className="detail-item-value" style={{ whiteSpace: 'pre-wrap' }}>
              {complaint.description}
            </div>
          </div>

          <div className="status-update-box">
            <label htmlFor="statusSelect" className="form-label" style={{ margin: 0 }}>
              Update Status:
            </label>
            <select
              id="statusSelect"
              className="form-control"
              style={{ width: 'auto', minWidth: '180px' }}
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              disabled={updating}
            >
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
            <button
              type="button"
              className="btn btn-primary"
              disabled={updating || selectedStatus === complaint.status}
              onClick={() => handleStatusUpdate(selectedStatus)}
            >
              {updating ? 'Updating...' : 'Save Status'}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default ComplaintDetails;
