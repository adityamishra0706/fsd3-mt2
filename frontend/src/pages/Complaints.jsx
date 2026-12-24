import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import ComplaintList from '../components/ComplaintList';
import { getComplaints, deleteComplaint } from '../services/complaint.service';

const CATEGORIES = [
  'Classroom',
  'Laboratory',
  'Library',
  'Washroom',
  'Electricity',
  'Internet',
  'Other',
];

const STATUSES = ['Pending', 'In Progress', 'Resolved'];

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [rollNumber, setRollNumber] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState('');

  const fetchComplaints = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getComplaints({ rollNumber, category, status });
      setComplaints(data);
    } catch (err) {
      setError(err.message || 'Failed to load complaints.');
    } finally {
      setLoading(false);
    }
  }, [rollNumber, category, status]);

  useEffect(() => {
    fetchComplaints();
  }, [fetchComplaints]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this complaint?');
    if (!confirmed) return;

    setDeletingId(id);
    setError('');
    try {
      await deleteComplaint(id);
      setComplaints((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
    } finally {
      setDeletingId('');
    }
  };

  const handleResetFilters = () => {
    setRollNumber('');
    setCategory('');
    setStatus('');
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">All Complaints</h1>
          <p className="page-subtitle">Search by roll number or filter by category and status.</p>
        </div>
        <Link to="/submit" className="btn btn-primary">
          New Complaint
        </Link>
      </div>

      <div className="card">
        <div className="filters-bar">
          <input
            type="text"
            className="form-control"
            placeholder="Search by roll number..."
            value={rollNumber}
            onChange={(e) => setRollNumber(e.target.value)}
            aria-label="Search by roll number"
          />

          <select
            className="form-control"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by category"
          >
            <option value="">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            className="form-control"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="">All Statuses</option>
            {STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <button type="button" className="btn btn-secondary" onClick={handleResetFilters}>
            Reset
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <div className="state-box">
            <p>Loading complaints...</p>
          </div>
        ) : (
          <ComplaintList
            complaints={complaints}
            onDelete={handleDelete}
            deletingId={deletingId}
          />
        )}
      </div>
    </section>
  );
}

export default Complaints;
