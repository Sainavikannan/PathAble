const express = require('express');

const router = express.Router();

const {
    createReport,
    getAllReports,
    updateReportStatus
} = require('../controllers/reportController');

const {
    protect,
    adminOnly
} = require('../middleware/authMiddleware');

// Create a report - Logged-in users
router.post('/', protect, createReport);

// Get all reports - Logged-in users
router.get('/', protect, getAllReports);

// Update report status - Admin only
router.put('/:id', protect, adminOnly, updateReportStatus);

module.exports = router;