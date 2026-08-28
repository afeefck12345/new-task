import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getUser } from '../services/api';

const UserDetails = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getUser(id);
        setUser(res.data.data);
      } catch (err) {
        setError('Something went wrong. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  if (loading) return <div className="container page-container"><div className="state-panel"><i className="bi bi-hourglass-split"></i>Loading...</div></div>;
  if (error) return <div className="container page-container"><div className="alert alert-danger"><i className="bi bi-exclamation-triangle-fill me-2"></i>{error}</div></div>;
  if (!user) return <div className="container page-container"><div className="state-panel"><i className="bi bi-inbox"></i>User not found.</div></div>;

  return (
    <div className="container page-container">
      <div className="page-header d-flex align-items-center gap-3">
        <div
          className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold"
          style={{ width: 56, height: 56, background: 'linear-gradient(135deg,#4f46e5,#3730a3)', fontSize: '1.3rem' }}
        >
          {user.firstName?.[0]}{user.lastName?.[0]}
        </div>
        <div>
          <h3 className="mb-0">{user.firstName} {user.lastName}</h3>
          <div className="page-subtitle">{user.email}</div>
        </div>
      </div>
      <div className="card">
        <div className="card-body p-4">
          <dl className="row mb-0">
            <dt className="col-sm-3">Full Name</dt>
            <dd className="col-sm-9">{user.firstName} {user.lastName}</dd>

            <dt className="col-sm-3">Email</dt>
            <dd className="col-sm-9">{user.email}</dd>

            <dt className="col-sm-3">Phone Number</dt>
            <dd className="col-sm-9">{user.phoneNumber}</dd>

            <dt className="col-sm-3">Date of Birth</dt>
            <dd className="col-sm-9">{new Date(user.dateOfBirth).toLocaleDateString()}</dd>

            <dt className="col-sm-3">Gender</dt>
            <dd className="col-sm-9">{user.gender}</dd>

            <dt className="col-sm-3">Address</dt>
            <dd className="col-sm-9">{user.address}</dd>

            <dt className="col-sm-3">City</dt>
            <dd className="col-sm-9">{user.city}</dd>

            <dt className="col-sm-3">Country</dt>
            <dd className="col-sm-9">{user.country}</dd>

            <dt className="col-sm-3">Status</dt>
            <dd className="col-sm-9">
              <span className={`badge ${user.status === 'Active' ? 'bg-success' : 'bg-secondary'}`}>
                {user.status}
              </span>
            </dd>

            <dt className="col-sm-3">Created Date</dt>
            <dd className="col-sm-9">{new Date(user.createdDate).toLocaleString()}</dd>

            <dt className="col-sm-3">Updated Date</dt>
            <dd className="col-sm-9">{new Date(user.updatedDate).toLocaleString()}</dd>
          </dl>
        </div>
      </div>
      <Link to="/" className="btn btn-secondary mt-3">
        <i className="bi bi-arrow-left me-1"></i> Back to Users List
      </Link>
    </div>
  );
};

export default UserDetails;
