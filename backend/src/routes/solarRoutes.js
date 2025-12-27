const express = require('express');
const { body } = require('express-validator');
const solarController = require('../controllers/solarController');
const authMiddleware = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

// Validation rules
const solarRequestValidation = [
  body('fullName')
    .trim()
    .notEmpty()
    .withMessage('Full name is required'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required'),
  body('address')
    .trim()
    .notEmpty()
    .withMessage('Address is required'),
  body('propertyType')
    .trim()
    .notEmpty()
    .withMessage('Property type is required')
];

// Routes
router.post('/', solarRequestValidation, validate, solarController.submitSolarRequest);
router.get('/user', authMiddleware, solarController.getUserSolarRequests);
router.get('/all', authMiddleware, solarController.getAllSolarRequests);
router.patch('/:id/status', authMiddleware, solarController.updateSolarRequestStatus);

module.exports = router;
