export const notFoundHandler = (_request, response) => {
  response.status(404).json({
    message: "Route not found.",
  });
};

export const errorHandler = (error, _request, response, _next) => {
  const statusCode = error.statusCode || 500;

  response.status(statusCode).json({
    message: error.message || "Unexpected server error.",
    details: error.details || null,
  });
};
