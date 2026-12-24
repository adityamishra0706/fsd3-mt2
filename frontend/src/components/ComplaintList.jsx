import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

function ComplaintList({ complaints, onDelete, deletingId }) {
  if (complaints.length === 0) {
    return (
      <div className="state-box">
        <p>No complaints found matching the current criteria.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="complaints-table">
        <thead>
          <tr>
            <th>Roll Number</th>
            <th>Student Name</th>
            <th>Category</th>
            <th>Location</th>
            <th>Status</th>
            <th>Submitted</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((complaint) => (
            <tr key={complaint._id}>
              <td>{complaint.rollNumber}</td>
              <td>{complaint.studentName}</td>
              <td>{complaint.category}</td>
              <td>{complaint.location}</td>
              <td>
                <StatusBadge status={complaint.status} />
              </td>
              <td>{new Date(complaint.createdAt).toLocaleDateString()}</td>
              <td>
                <div className="actions-row">
                  <Link
                    to={`/complaints/${complaint._id}`}
                    className="btn btn-secondary btn-sm"
                  >
                    View
                  </Link>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    disabled={deletingId === complaint._id}
                    onClick={() => onDelete(complaint._id)}
                  >
                    {deletingId === complaint._id ? 'Deleting...' : 'Delete'}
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

export default ComplaintList;
