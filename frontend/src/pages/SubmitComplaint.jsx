import { useState } from 'react';
import { Link } from 'react-router-dom';
import ComplaintForm from '../components/ComplaintForm';
import { createComplaint } from '../services/complaint.service';

function SubmitComplaint() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = async (payload) => {
    setIsSubmitting(true);
    setError('');
    setSuccessMessage('');
    try {
      await createComplaint(payload);
      setSuccessMessage('Complaint submitted successfully with status "Pending".');
      return true;
    } catch (err) {
      setError(err.message || 'Failed to submit complaint.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Submit Complaint</h1>
          <p className="page-subtitle">Report a campus facility issue for review and resolution.</p>
        </div>
        <Link to="/complaints" className="btn btn-secondary">
          View All Complaints
        </Link>
      </div>

      <div className="card">
        {error && <div className="alert alert-error">{error}</div>}
        {successMessage && (
          <div className="alert alert-success">
            {successMessage}{' '}
            <Link to="/complaints" style={{ fontWeight: 600, color: 'inherit' }}>
              View Complaints
            </Link>
          </div>
        )}
        <ComplaintForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
      </div>
    </section>
  );
}

export default SubmitComplaint;
