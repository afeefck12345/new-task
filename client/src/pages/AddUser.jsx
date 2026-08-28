import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserForm from '../components/UserForm';
import { createUser } from '../services/api';

const AddUser = () => {
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    setError('');
    try {
      await createUser(data);
      navigate('/', { state: { successMsg: 'User created successfully' } });
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="container page-container">
      <div className="page-header">
        <h3><i className="bi bi-person-plus-fill me-2"></i>Add User</h3>
        <div className="page-subtitle">Create a new user record</div>
      </div>
      <div className="card">
        <div className="card-body p-4">
          <UserForm onSubmit={handleSubmit} error={error} isEdit={false} />
        </div>
      </div>
    </div>
  );
};

export default AddUser;
