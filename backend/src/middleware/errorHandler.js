const errorHandler = (err, req, res, next) => {
  // eslint-disable-next-line no-console
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  const status = err.statusCode || 500;
  return res.status(status).json({
    message: err.message || "Internal Server Error"
  });
};

module.exports = errorHandler;
