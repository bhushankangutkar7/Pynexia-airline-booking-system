const validateRequest = (schema, source = 'body') => {
  const allowedSources = ['body', 'query', 'params'];

  if (!allowedSources.includes(source)) {
    throw new Error(`Invalid validation source: ${source}`);
  };

  return async(req, res, next) => {
    try{
      const validated = await schema.validate(
        req[source],
        {
          abortEarly: false,
          stripUnknown: true,
        }
      );

      if (source === 'body') {
        req.validatedBody = validated;
      } else {
        req[`validated${source[0].toUpperCase()}${source.slice(1)}`] = validated;
      }
      next();
    } catch(error) {
      console.error('Validation error:', error);
      next(error);
    };
  };
};

export default validateRequest;