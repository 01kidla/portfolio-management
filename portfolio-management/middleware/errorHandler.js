const errorHandler = (err, req, res, next) => {
  console.error(err.stack || err);

  // express.json() reports malformed JSON with status 400.
  const statusCode = err.status === 400 ? 400 : 500;
  const message = statusCode === 400 ? "Invalid JSON request body" : "Internal Server Error";

  res.status(statusCode).json({
    success: false,
    message
  });
};

module.exports = errorHandler;
