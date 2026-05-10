// src/middlewares/validate.middleware.js
// Zod request body validation middleware factory.
// Usage: router.post('/auth/register', validate(registerSchema), controller)
// Rejects invalid requests before they reach the controller.

/**
 * Create a validation middleware for a given Zod schema.
 * @param {import('zod').ZodSchema} schema
 * @returns Express middleware
 */
const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const errors = result.error.flatten().fieldErrors;
    return res.status(400).json({
      success: false,
      data: null,
      message: "Validation failed",
      error: errors,
    });
  }

  // Replace req.body with the parsed (and potentially defaulted) values
  req.body = result.data;
  next();
};

export default validate;
