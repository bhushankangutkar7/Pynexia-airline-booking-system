const validateRequest = (schema) => {
  return async(req, res, next) => {
    try{
      req.body = await schema.validate(
        req.body,
        {
          abortEarly: false,
          stripUnknown: true,
        }
      );
      next();
    } catch(error) {
      console.error('Validation error:', error);
      next(error);
    };
  };
};

export default validateRequest;