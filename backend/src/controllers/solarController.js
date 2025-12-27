const { query } = require('../config/database');

// Submit solar installation request
exports.submitSolarRequest = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      address,
      propertyType,
      roofArea,
      monthlyBill,
      preferredDate,
      message
    } = req.body;

    const userId = req.user ? req.user.id : null;

    const result = await query(
      `INSERT INTO solar_installations 
       (user_id, full_name, email, phone, address, property_type, roof_area, monthly_bill, preferred_date, message)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING id, created_at`,
      [userId, fullName, email, phone, address, propertyType, roofArea, monthlyBill, preferredDate, message]
    );

    const installation = result.rows[0];

    res.status(201).json({
      success: true,
      message: 'Solar installation request submitted successfully! Our team will contact you soon.',
      data: {
        id: installation.id,
        submittedAt: installation.created_at
      }
    });
  } catch (error) {
    console.error('Solar installation submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit solar installation request. Please try again.'
    });
  }
};

// Get user's solar installation requests
exports.getUserSolarRequests = async (req, res) => {
  try {
    const result = await query(
      'SELECT * FROM solar_installations WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );

    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error('Get user solar requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch solar installation requests'
    });
  }
};

// Get all solar installation requests (admin)
exports.getAllSolarRequests = async (req, res) => {
  try {
    const { status, limit = 50, offset = 0 } = req.query;

    let queryText = 'SELECT * FROM solar_installations';
    let params = [];

    if (status) {
      queryText += ' WHERE status = $1';
      params.push(status);
    }

    queryText += ' ORDER BY created_at DESC LIMIT $' + (params.length + 1) + ' OFFSET $' + (params.length + 2);
    params.push(limit, offset);

    const result = await query(queryText, params);

    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length
    });
  } catch (error) {
    console.error('Get all solar requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch solar installation requests'
    });
  }
};

// Update solar installation status
exports.updateSolarRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const result = await query(
      'UPDATE solar_installations SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Solar installation request not found'
      });
    }

    res.json({
      success: true,
      message: 'Status updated successfully',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Update solar request status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update status'
    });
  }
};
