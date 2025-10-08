const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  const status = err.statusCode || 500;
  res.status(status).json({
    error: err.name,
    message: err.message || "Internal Server Error",
  });
};
export default errorHandler;
