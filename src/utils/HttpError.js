const httpError = (statusCode, message) => {
  return Object.assign(new Error(message), { statusCode });
};

export default httpError;