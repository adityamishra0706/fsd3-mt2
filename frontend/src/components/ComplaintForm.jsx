import { useState } from 'react';

const CATEGORIES = [
  'Classroom',
  'Laboratory',
  'Library',
  'Washroom',
  'Electricity',
  'Internet',
  'Other',
];

const INITIAL_FORM = {
  studentName: '',
  rollNumber: '',
  email: '',
  category: '',
  location: '',
  description: '',
};

function ComplaintForm({ onSubmit, isSubmitting }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});

  const validate = () => {
    const errors = {};
    if (!formData.studentName.trim() || formData.studentName.trim().length < 2) {
      errors.studentName = 'Student name must be at least 2 characters.';
    }
    if (!formData.rollNumber.trim() || formData.rollNumber.trim().length < 2) {
      errors.rollNumber = 'Roll number is required.';
    }
    if (!/^\S+@\S+\.\S+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.category) {
      errors.category = 'Please select a category.';
    }
    if (!formData.location.trim() || formData.location.trim().length < 2) {
      errors.location = 'Location is required.';
    }
    if (!formData.description.trim() || formData.description.trim().length < 5) {
      errors.description = 'Description must be at least 5 characters.';
    }
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    const success = await onSubmit({
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      email: formData.email.trim(),
      category: formData.category,
      location: formData.location.trim(),
      description: formData.description.trim(),
    });

    if (success) {
      setFormData(INITIAL_FORM);
      setFieldErrors({});
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-group">
          <label className="form-label" htmlFor="studentName">Student Name</label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            className="form-control"
            placeholder="e.g. Aditya Mishra"
            value={formData.studentName}
            onChange={handleChange}
          />
          {fieldErrors.studentName && <span className="field-error">{fieldErrors.studentName}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="rollNumber">Roll Number</label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            className="form-control"
            placeholder="e.g. 22BCS101"
            value={formData.rollNumber}
            onChange={handleChange}
          />
          {fieldErrors.rollNumber && <span className="field-error">{fieldErrors.rollNumber}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            className="form-control"
            placeholder="e.g. student@campus.edu"
            value={formData.email}
            onChange={handleChange}
          />
          {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            className="form-control"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Select category</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {fieldErrors.category && <span className="field-error">{fieldErrors.category}</span>}
        </div>

        <div className="form-group full-width">
          <label className="form-label" htmlFor="location">Location</label>
          <input
            id="location"
            name="location"
            type="text"
            className="form-control"
            placeholder="e.g. Block B, Room 204"
            value={formData.location}
            onChange={handleChange}
          />
          {fieldErrors.location && <span className="field-error">{fieldErrors.location}</span>}
        </div>

        <div className="form-group full-width">
          <label className="form-label" htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            className="form-control"
            placeholder="Describe the facility issue in detail..."
            value={formData.description}
            onChange={handleChange}
          />
          {fieldErrors.description && <span className="field-error">{fieldErrors.description}</span>}
        </div>
      </div>

      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
      </button>
    </form>
  );
}

export default ComplaintForm;
