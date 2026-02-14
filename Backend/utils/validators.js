const { body, param, query } = require('express-validator');

/**
 * Validation schemas for various endpoints
 */

const validators = {
    // Product validation
    createProduct: [
        body('name').trim().notEmpty().withMessage('Product name is required'),
        body('category').isIn(['new-machines', 'used-machines', 'parts', 'reagents'])
            .withMessage('Invalid category'),
        body('description').trim().notEmpty().withMessage('Description is required'),
        body('price').optional().isNumeric().withMessage('Price must be a number'),
        body('model').optional().trim(),
        body('status').optional().isIn(['active', 'inactive']),
    ],

    updateProduct: [
        param('id').isMongoId().withMessage('Invalid product ID'),
        body('name').optional().trim().notEmpty().withMessage('Product name cannot be empty'),
        body('category').optional().isIn(['new-machines', 'used-machines', 'parts', 'reagents'])
            .withMessage('Invalid category'),
        body('description').optional().trim().notEmpty().withMessage('Description cannot be empty'),
        body('price').optional().isNumeric().withMessage('Price must be a number'),
        body('status').optional().isIn(['active', 'inactive']),
    ],

    // Contact form validation
    createContact: [
        body('name').trim().notEmpty().withMessage('Name is required'),
        body('email').isEmail().withMessage('Valid email is required'),
        body('phone').optional().trim(),
        body('message').trim().notEmpty().withMessage('Message is required')
            .isLength({ min: 5 }).withMessage('Message must be at least 5 characters'),
    ],

    // Hero slide validation
    createHeroSlide: [
        body('title').optional().trim(),
        body('subtitle').optional().trim(),
        body('linkUrl').optional().trim(),
        body('linkText').optional().trim(),
        body('isActive').optional(),
        body('order').optional().isInt(),
    ],

    // Team member validation
    createTeamMember: [
        body('name').trim().notEmpty().withMessage('Name is required'),
        body('position').trim().notEmpty().withMessage('Position is required'),
        body('bio').optional().trim(),
        body('order').optional().isInt(),
    ],

    // Company info validation
    createCompanyInfo: [
        body('section').trim().notEmpty().withMessage('Section is required'),
        body('title').optional().trim(),
        body('content').trim().notEmpty().withMessage('Content is required'),
    ],

    // Admin login validation
    adminLogin: [
        body('username').trim().notEmpty().withMessage('Username is required'),
        body('password').notEmpty().withMessage('Password is required'),
    ],
};

module.exports = validators;
