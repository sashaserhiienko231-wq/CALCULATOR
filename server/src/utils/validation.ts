import Joi from 'joi'

export const authValidation = {
  register: Joi.object({
    email: Joi.string().email().required().messages({
      'string.email': 'Please provide a valid email',
      'any.required': 'Email is required'
    }),
    password: Joi.string().min(6).required().messages({
      'string.min': 'Password must be at least 6 characters long',
      'any.required': 'Password is required'
    }),
    name: Joi.string().min(2).max(50).required().messages({
      'string.min': 'Name must be at least 2 characters long',
      'string.max': 'Name cannot exceed 50 characters',
      'any.required': 'Name is required'
    })
  }),

  login: Joi.object({
    email: Joi.string().email().required().messages({
      'string.email': 'Please provide a valid email',
      'any.required': 'Email is required'
    }),
    password: Joi.string().required().messages({
      'any.required': 'Password is required'
    })
  })
}

export const calculationValidation = {
  create: Joi.object({
    expression: Joi.string().required().messages({
      'any.required': 'Expression is required'
    }),
    result: Joi.number().required().messages({
      'any.required': 'Result is required'
    }),
    explanation: Joi.string().optional(),
    isFavorite: Joi.boolean().optional().default(false)
  }),

  update: Joi.object({
    expression: Joi.string().optional(),
    result: Joi.number().optional(),
    explanation: Joi.string().optional(),
    isFavorite: Joi.boolean().optional()
  })
}

export const validate = (schema: Joi.ObjectSchema) => {
  return (req: any, res: any, next: any) => {
    const { error } = schema.validate(req.body)
    
    if (error) {
      const message = error.details[0].message
      return res.status(400).json({
        success: false,
        error: message
      })
    }
    
    next()
  }
}
