import { useState } from 'react';

const emptyForm = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  phoneNumber: '',
  dateOfBirth: '',
  gender: '',
  address: '',
  city: '',
  country: '',
  status: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^\+?[0-9]{7,15}$/;

const validate = (formData, isEdit) => {
  const errors = {};

  if (!formData.firstName.trim()) errors.firstName = 'First name is required';
  if (!formData.lastName.trim()) errors.lastName = 'Last name is required';

  if (!formData.email.trim()) {
    errors.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(formData.email.trim())) {
    errors.email = 'Please enter a valid email address';
  }

  if (!isEdit && !formData.password) {
    errors.password = 'Password is required';
  } else if (formData.password && formData.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  if (!formData.phoneNumber.trim()) {
    errors.phoneNumber = 'Phone number is required';
  } else if (!PHONE_REGEX.test(formData.phoneNumber.trim())) {
    errors.phoneNumber = 'Enter a valid phone number (7-15 digits)';
  }

  if (!formData.dateOfBirth) errors.dateOfBirth = 'Date of birth is required';
  if (!formData.gender) errors.gender = 'Gender is required';
  if (!formData.status) errors.status = 'Status is required';
  if (!formData.address.trim()) errors.address = 'Address is required';
  if (!formData.city.trim()) errors.city = 'City is required';
  if (!formData.country.trim()) errors.country = 'Country is required';

  return errors;
};

const UserForm = ({ initialData, onSubmit, isEdit, error }) => {
  const [formData, setFormData] = useState({ ...emptyForm, ...initialData });
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (fieldErrors[name]) {
      setFieldErrors({ ...fieldErrors, [name]: undefined });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validate(formData, isEdit);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const payload = { ...formData };
    if (isEdit && !payload.password) {
      delete payload.password;
    }
    onSubmit(payload);
  };

  const inputClass = (field) => `form-control${fieldErrors[field] ? ' is-invalid' : ''}`;
  const selectClass = (field) => `form-select${fieldErrors[field] ? ' is-invalid' : ''}`;

  return (
    <form onSubmit={handleSubmit} noValidate>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">First Name</label>
          <input
            type="text"
            className={inputClass('firstName')}
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
          />
          {fieldErrors.firstName && <div className="invalid-feedback">{fieldErrors.firstName}</div>}
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Last Name</label>
          <input
            type="text"
            className={inputClass('lastName')}
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
          />
          {fieldErrors.lastName && <div className="invalid-feedback">{fieldErrors.lastName}</div>}
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className={inputClass('email')}
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {fieldErrors.email && <div className="invalid-feedback">{fieldErrors.email}</div>}
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">
            Password {isEdit && <small className="text-muted">(leave blank to keep unchanged)</small>}
          </label>
          <input
            type="password"
            className={inputClass('password')}
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
          {fieldErrors.password && <div className="invalid-feedback">{fieldErrors.password}</div>}
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Phone Number</label>
          <input
            type="tel"
            className={inputClass('phoneNumber')}
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
          />
          {fieldErrors.phoneNumber && <div className="invalid-feedback">{fieldErrors.phoneNumber}</div>}
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Date of Birth</label>
          <input
            type="date"
            className={inputClass('dateOfBirth')}
            name="dateOfBirth"
            value={formData.dateOfBirth ? formData.dateOfBirth.substring(0, 10) : ''}
            onChange={handleChange}
          />
          {fieldErrors.dateOfBirth && <div className="invalid-feedback">{fieldErrors.dateOfBirth}</div>}
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Gender</label>
          <select
            className={selectClass('gender')}
            name="gender"
            value={formData.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {fieldErrors.gender && <div className="invalid-feedback">{fieldErrors.gender}</div>}
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Status</label>
          <select
            className={selectClass('status')}
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="">Select Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          {fieldErrors.status && <div className="invalid-feedback">{fieldErrors.status}</div>}
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Address</label>
        <textarea
          className={inputClass('address')}
          name="address"
          value={formData.address}
          onChange={handleChange}
          rows="2"
        ></textarea>
        {fieldErrors.address && <div className="invalid-feedback">{fieldErrors.address}</div>}
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">City</label>
          <input
            type="text"
            className={inputClass('city')}
            name="city"
            value={formData.city}
            onChange={handleChange}
          />
          {fieldErrors.city && <div className="invalid-feedback">{fieldErrors.city}</div>}
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Country</label>
          <input
            type="text"
            className={inputClass('country')}
            name="country"
            value={formData.country}
            onChange={handleChange}
          />
          {fieldErrors.country && <div className="invalid-feedback">{fieldErrors.country}</div>}
        </div>
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">
          Save
        </button>
        <a href="/" className="btn btn-secondary">
          Cancel
        </a>
      </div>
    </form>
  );
};

export default UserForm;
