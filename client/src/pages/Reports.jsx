import { useEffect, useState } from 'react';
import { getUserReport } from '../services/api';

const Reports = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await getUserReport();
        setReport(res.data.data);
      } catch (err) {
        setError('Something went wrong. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, []);

  if (loading) return <div className="container page-container"><div className="state-panel"><i className="bi bi-hourglass-split"></i>Loading...</div></div>;
  if (error) return <div className="container page-container"><div className="alert alert-danger"><i className="bi bi-exclamation-triangle-fill me-2"></i>{error}</div></div>;
  if (!report) return null;

  return (
    <div className="container page-container">
      <div className="page-header">
        <h3>User Reports</h3>
        <div className="page-subtitle">Overview of your user base</div>
      </div>

      <div className="row mb-4 g-3">
        <div className="col-md-4">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#eef2ff', color: '#4f46e5' }}>
              <i className="bi bi-people-fill"></i>
            </div>
            <div>
              <div className="stat-value">{report.totalUsers}</div>
              <div className="stat-label">Total Users</div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#ecfdf5', color: '#16a34a' }}>
              <i className="bi bi-person-check-fill"></i>
            </div>
            <div>
              <div className="stat-value">{report.activeUsers}</div>
              <div className="stat-label">Active Users</div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#f1f5f9', color: '#64748b' }}>
              <i className="bi bi-person-dash-fill"></i>
            </div>
            <div>
              <div className="stat-value">{report.inactiveUsers}</div>
              <div className="stat-label">Inactive Users</div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-md-6">
          <div className="card h-100">
            <div className="card-header">
              <i className="bi bi-gender-ambiguous me-2"></i>Gender Statistics
            </div>
            <ul className="list-group list-group-flush">
              {Object.entries(report.genderStats).map(([gender, count]) => (
                <li key={gender} className="list-group-item d-flex justify-content-between align-items-center">
                  <span>{gender}</span>
                  <span className="badge bg-primary rounded-pill">{count}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card h-100">
            <div className="card-header">
              <i className="bi bi-geo-alt-fill me-2"></i>City Statistics
            </div>
            {report.cityStats.length === 0 ? (
              <div className="card-body text-muted">No data available.</div>
            ) : (
              <ul className="list-group list-group-flush">
                {report.cityStats.map((c) => (
                  <li key={c.city} className="list-group-item d-flex justify-content-between align-items-center">
                    <span>{c.city}</span>
                    <span className="badge bg-primary rounded-pill">{c.count}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
