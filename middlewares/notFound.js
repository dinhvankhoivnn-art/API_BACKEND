const notFound = (req, res, next) => {
  const error = `Route ${req.originalUrl} not found`;
  res.status(404).json({
    success: false,
    message: `Router ${req.originalUrl} not found`,
    error: error.message,
  });
};

module.exports = {
  notFound,
};
