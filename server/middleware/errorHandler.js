const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ success: false, message: message.join(', ') });
  }

  if (err.code === 11000) {
    return res.status(400).json({ success: false, message: 'Email already exists' });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ success: false, message: 'Invalid user ID' });
  }

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Server error',
  });
};

module.exports = errorHandler;
