const Joi = require('joi');

const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.details.map(detail => ({
          field: detail.path.join('.'),
          message: detail.message
        }))
      });
    }
    
    next();
  };
};

// Auth validation schemas
const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  firstName: Joi.string().min(2).max(50).required(),
  lastName: Joi.string().min(2).max(50).required(),
  phone: Joi.string().optional(),
  role: Joi.string().valid('BUYER', 'SELLER').default('BUYER')
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const forgotPasswordSchema = Joi.object({
  email: Joi.string().email().required()
});

const resetPasswordSchema = Joi.object({
  token: Joi.string().required(),
  password: Joi.string().min(6).required()
});

// Product validation schemas
const createProductSchema = Joi.object({
  name: Joi.string().min(3).max(200).required(),
  description: Joi.string().min(10).max(2000).required(),
  price: Joi.number().positive().required(),
  category: Joi.string().min(2).max(50).required(),
  subcategory: Joi.string().max(50).optional(),
  stock: Joi.number().integer().min(0).default(0),
  sku: Joi.string().max(50).optional(),
  weight: Joi.number().positive().optional(),
  dimensions: Joi.object({
    length: Joi.number().positive(),
    width: Joi.number().positive(),
    height: Joi.number().positive()
  }).optional(),
  isDigital: Joi.boolean().default(false),
  tags: Joi.array().items(Joi.string()).optional()
});

const updateProductSchema = Joi.object({
  name: Joi.string().min(3).max(200).optional(),
  description: Joi.string().min(10).max(2000).optional(),
  price: Joi.number().positive().optional(),
  category: Joi.string().min(2).max(50).optional(),
  subcategory: Joi.string().max(50).optional(),
  stock: Joi.number().integer().min(0).optional(),
  sku: Joi.string().max(50).optional(),
  weight: Joi.number().positive().optional(),
  dimensions: Joi.object({
    length: Joi.number().positive(),
    width: Joi.number().positive(),
    height: Joi.number().positive()
  }).optional(),
  isDigital: Joi.boolean().optional(),
  tags: Joi.array().items(Joi.string()).optional(),
  isActive: Joi.boolean().optional()
});

// Order validation schemas
const createOrderSchema = Joi.object({
  items: Joi.array().items(
    Joi.object({
      productId: Joi.string().required(),
      quantity: Joi.number().integer().min(1).required()
    })
  ).min(1).required(),
  shippingAddress: Joi.object({
    firstName: Joi.string().required(),
    lastName: Joi.string().required(),
    address1: Joi.string().required(),
    address2: Joi.string().optional(),
    city: Joi.string().required(),
    state: Joi.string().required(),
    zipCode: Joi.string().required(),
    country: Joi.string().required(),
    phone: Joi.string().optional()
  }).required(),
  billingAddress: Joi.object({
    firstName: Joi.string().required(),
    lastName: Joi.string().required(),
    address1: Joi.string().required(),
    address2: Joi.string().optional(),
    city: Joi.string().required(),
    state: Joi.string().required(),
    zipCode: Joi.string().required(),
    country: Joi.string().required(),
    phone: Joi.string().optional()
  }).optional(),
  notes: Joi.string().max(500).optional()
});

// Seller validation schemas
const createSellerSchema = Joi.object({
  businessName: Joi.string().min(2).max(100).required(),
  businessType: Joi.string().valid('INDIVIDUAL', 'BUSINESS', 'CORPORATION').required(),
  taxId: Joi.string().optional(),
  bankAccount: Joi.string().optional()
});

const updateSellerSchema = Joi.object({
  businessName: Joi.string().min(2).max(100).optional(),
  businessType: Joi.string().valid('INDIVIDUAL', 'BUSINESS', 'CORPORATION').optional(),
  taxId: Joi.string().optional(),
  bankAccount: Joi.string().optional()
});

// Review validation schemas
const createReviewSchema = Joi.object({
  rating: Joi.number().integer().min(1).max(5).required(),
  comment: Joi.string().max(1000).optional()
});

// Address validation schemas
const createAddressSchema = Joi.object({
  type: Joi.string().valid('SHIPPING', 'BILLING').default('SHIPPING'),
  firstName: Joi.string().min(2).max(50).required(),
  lastName: Joi.string().min(2).max(50).required(),
  company: Joi.string().max(100).optional(),
  address1: Joi.string().min(5).max(200).required(),
  address2: Joi.string().max(200).optional(),
  city: Joi.string().min(2).max(100).required(),
  state: Joi.string().min(2).max(100).required(),
  zipCode: Joi.string().min(3).max(20).required(),
  country: Joi.string().min(2).max(100).required(),
  phone: Joi.string().optional(),
  isDefault: Joi.boolean().default(false)
});

module.exports = {
  validateRequest,
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  createProductSchema,
  updateProductSchema,
  createOrderSchema,
  createSellerSchema,
  updateSellerSchema,
  createReviewSchema,
  createAddressSchema
};
