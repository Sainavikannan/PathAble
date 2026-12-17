
const SavedRoute = require('../models/SavedRoute');

// Save a route
const saveRoute = async (req, res) => {
    try {
        const {
            startLocation,
            destination,
            startCoords,
            destinationCoords,
            routeName,
            preference,
            distance,
            estimatedTime,
            obstacleCount,
            highSeverityCount,
            obstacleScore
        } = req.body;

        if (
            !startLocation ||
            !destination ||
            !startCoords ||
            !destinationCoords ||
            !preference
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required route details.'
            });
        }

        const savedRoute = await SavedRoute.create({
            user: req.user._id,
            startLocation,
            destination,
            startCoords,
            destinationCoords,
            routeName,
            preference,
            distance,
            estimatedTime,
            obstacleCount,
            highSeverityCount,
            obstacleScore
        });

        res.status(201).json({
            success: true,
            message: 'Route saved successfully!',
            savedRoute
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get logged-in user's saved routes
const getSavedRoutes = async (req, res) => {
    try {
        const savedRoutes = await SavedRoute.find({
            user: req.user._id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: savedRoutes.length,
            savedRoutes
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete a saved route
const deleteSavedRoute = async (req, res) => {
    try {
        const savedRoute = await SavedRoute.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!savedRoute) {
            return res.status(404).json({
                success: false,
                message: 'Saved route not found.'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Saved route deleted successfully!'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    saveRoute,
    getSavedRoutes,
    deleteSavedRoute
};
