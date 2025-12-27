const express = require('express');
const { body } = require('express-validator');
const contactController = require('../controllers/contactController');
const authMiddleware = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

// Validation rules
const contactValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  body('message')
    .trim()
    .notEmpty()
    .isLength({ min: 10 })
    .withMessage('Message must be at least 10 characters long')
];

// Public routes
router.post('/', contactValidation, validate, contactController.submitContactForm);

// Protected routes (admin only)
router.get('/', authMiddleware, contactController.getContactSubmissions);
router.patch('/:id/status', authMiddleware, contactController.updateContactStatus);

module.exports = router;
