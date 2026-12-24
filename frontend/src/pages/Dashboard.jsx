import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service';

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard statistics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Overview of campus facility complaints and resolution status.</p>
        </div>
        <div className="actions-row">
          <Link to="/submit" className="btn btn-primary">
            Submit Complaint
          </Link>
          <Link to="/complaints" className="btn btn-secondary">
            View All Complaints
          </Link>
        </div>
      </div>

      {loading && (
        <div className="card state-box">
          <p>Loading dashboard statistics...</p>
        </div>
      )}

      {!loading && error && (
        <div className="alert alert-error">
          <p>{error}</p>
          <button type="button" className="btn btn-secondary btn-sm" onClick={fetchStats} style={{ marginTop: '0.75rem' }}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Total Complaints</div>
            <div className="stat-value">{stats.total}</div>
          </div>
          <div className="stat-card pending">
            <div className="stat-label">Pending</div>
            <div className="stat-value">{stats.pending}</div>
          </div>
          <div className="stat-card progress">
            <div className="stat-label">In Progress</div>
            <div className="stat-value">{stats.inProgress}</div>
          </div>
          <div className="stat-card resolved">
            <div className="stat-label">Resolved</div>
            <div className="stat-value">{stats.resolved}</div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Dashboard;
