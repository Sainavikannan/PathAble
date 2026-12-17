
const express = require('express');

const router = express.Router();

const {
    saveRoute,
    getSavedRoutes,
    deleteSavedRoute
} = require('../controllers/savedRouteController');

const { protect } = require('../middleware/authMiddleware');

// Save a route
router.post('/', protect, saveRoute);

// Get logged-in user's saved routes
router.get('/', protect, getSavedRoutes);

// Delete a saved route
router.delete('/:id', protect, deleteSavedRoute);

module.exports = router;
