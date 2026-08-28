import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import UserForm from '../components/UserForm';
import { getUser, updateUser } from '../services/api';

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();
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

  const handleSubmit = async (data) => {
    setError('');
    try {
      await updateUser(id, data);
      navigate('/', { state: { successMsg: 'User updated successfully' } });
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    }
  };

  if (loading) return <div className="container page-container"><div className="state-panel"><i className="bi bi-hourglass-split"></i>Loading...</div></div>;
  if (!user) return <div className="container page-container"><div className="state-panel"><i className="bi bi-inbox"></i>User not found.</div></div>;

  return (
    <div className="container page-container">
      <div className="page-header">
        <h3><i className="bi bi-pencil-square me-2"></i>Edit User</h3>
        <div className="page-subtitle">Update user information</div>
      </div>
      <div className="card">
        <div className="card-body p-4">
          <UserForm initialData={user} onSubmit={handleSubmit} error={error} isEdit={true} />
        </div>
      </div>
    </div>
  );
};

export default EditUser;
