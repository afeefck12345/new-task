import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getUsers, deleteUser } from '../services/api';
import ConfirmModal from '../components/ConfirmModal';

const UsersList = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState(location.state?.successMsg || '');
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    if (location.state?.successMsg) {
      navigate(location.pathname, { replace: true, state: {} });
      const timer = setTimeout(() => setSuccessMsg(''), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getUsers();
      setUsers(res.data.data);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDeleteConfirm = async () => {
    try {
      await deleteUser(deleteId);
      setSuccessMsg('User deleted successfully');
      setDeleteId(null);
      fetchUsers();
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      setError('Something went wrong. Please try again.');
      setDeleteId(null);
    }
  };

  return (
    <div className="container page-container">
      <div className="d-flex justify-content-between align-items-center page-header">
        <div>
          <h3>Users</h3>
          <div className="page-subtitle">Manage your organization's users</div>
        </div>
        <Link to="/users/add" className="btn btn-primary">
          <i className="bi bi-plus-circle me-1"></i> Add User
        </Link>
      </div>

      {successMsg && <div className="alert alert-success"><i className="bi bi-check-circle-fill me-2"></i>{successMsg}</div>}
      {error && <div className="alert alert-danger"><i className="bi bi-exclamation-triangle-fill me-2"></i>{error}</div>}

      {loading ? (
        <div className="state-panel">
          <i className="bi bi-hourglass-split"></i>
          Loading...
        </div>
      ) : users.length === 0 ? (
        <div className="state-panel">
          <i className="bi bi-inbox"></i>
          No users found.
        </div>
      ) : (
        <div className="table-responsive table-card">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Gender</th>
                <th>City</th>
                <th>Status</th>
                <th>Created Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>
                    {user.firstName} {user.lastName}
                  </td>
                  <td>{user.email}</td>
                  <td>{user.phoneNumber}</td>
                  <td>{user.gender}</td>
                  <td>{user.city}</td>
                  <td>
                    <span
                      className={`badge ${
                        user.status === 'Active' ? 'bg-success' : 'bg-secondary'
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td>{new Date(user.createdDate).toLocaleDateString()}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <Link to={`/users/${user._id}`} className="btn btn-sm btn-outline-info" title="View">
                        <i className="bi bi-eye"></i>
                      </Link>
                      <Link to={`/users/${user._id}/edit`} className="btn btn-sm btn-outline-primary" title="Edit">
                        <i className="bi bi-pencil"></i>
                      </Link>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => setDeleteId(user._id)}
                        title="Delete"
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal
        show={!!deleteId}
        message="Are you sure you want to delete this user?"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};

export default UsersList;
