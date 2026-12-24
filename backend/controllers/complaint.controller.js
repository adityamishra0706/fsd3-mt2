const mongoose = require('mongoose');
const { Complaint } = require('../models/Complaint');

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const formatValidationError = (err) => {
  const errors = Object.values(err.errors || {}).map((e) => e.message);
  return {
    message: errors[0] || 'Validation failed',
    errors,
  };
};

// POST /api/complaints
const createComplaint = async (req, res, next) => {
  try {
    const { studentName, rollNumber, email, category, location, description } = req.body || {};

    const complaint = await Complaint.create({
      studentName,
      rollNumber,
      email,
      category,
      location,
      description,
      status: 'Pending',
    });

    return res.status(201).json(complaint);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json(formatValidationError(err));
    }
    return next(err);
  }
};

// GET /api/complaints
const getComplaints = async (req, res, next) => {
  try {
    const { rollNumber, category, status } = req.query;
    const filter = {};

    if (rollNumber && rollNumber.trim()) {
      filter.rollNumber = { $regex: escapeRegex(rollNumber.trim()), $options: 'i' };
    }
    if (category && category.trim()) {
      filter.category = category.trim();
    }
    if (status && status.trim()) {
      filter.status = status.trim();
    }

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(complaints);
  } catch (err) {
    return next(err);
  }
};

// GET /api/complaints/:id
const getComplaintById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid complaint ID' });
    }

    const complaint = await Complaint.findById(id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    return res.status(200).json(complaint);
  } catch (err) {
    return next(err);
  }
};

// PUT /api/complaints/:id
const updateComplaint = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid complaint ID' });
    }

    const allowedFields = [
      'studentName',
      'rollNumber',
      'email',
      'category',
      'location',
      'description',
      'status',
    ];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body && req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No valid fields provided for update' });
    }

    const complaint = await Complaint.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    return res.status(200).json(complaint);
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') {
      return res.status(400).json(
        err.name === 'ValidationError'
          ? formatValidationError(err)
          : { message: 'Invalid input data' }
      );
    }
    return next(err);
  }
};

// DELETE /api/complaints/:id
const deleteComplaint = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid complaint ID' });
    }

    const complaint = await Complaint.findByIdAndDelete(id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    return res.status(200).json({ message: 'Complaint deleted successfully' });
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
};
