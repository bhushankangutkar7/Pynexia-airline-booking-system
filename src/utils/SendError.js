  // Helper for consistent error responses
  const sendError = (res, status, message, errors = undefined) => {
    return res.status(status).json({
      status,
      success: false,
      message,
      ...(errors !== undefined && { errors }),
      data: null,
    });
  };

  export default sendError;