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
    <div className="page-container">
      <div className="card">
        <div className="card-body p-4">
          <UserForm onSubmit={handleSubmit} error={error} isEdit={false} />
        </div>
      </div>
    </div>
  );
};

export default AddUser;
