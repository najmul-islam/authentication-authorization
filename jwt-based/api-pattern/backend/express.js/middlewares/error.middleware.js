const errorHandler = (err, req, res, next) => {
  // err.status is set by express.json() for a broken JSON body (400)
  let statusCode =
    res.statusCode !== 200 ? res.statusCode : err.status || err.statusCode || 500;
  let message = err.message;

  if (err.name === "CastError" && err.kind === "ObjectId") {
    statusCode = 404;
    message = "Resource not found";
  }

  res.status(statusCode).json({
    message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

module.exports = errorHandler;
