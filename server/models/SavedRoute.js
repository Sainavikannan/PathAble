
const mongoose = require('mongoose');

const savedRouteSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    startLocation: {
        type: String,
        required: true,
        trim: true
    },

    destination: {
        type: String,
        required: true,
        trim: true
    },

    startCoords: {
        lat: {
            type: Number,
            required: true
        },
        lng: {
            type: Number,
            required: true
        }
    },

    destinationCoords: {
        lat: {
            type: Number,
            required: true
        },
        lng: {
            type: Number,
            required: true
        }
    },

    routeName: {
        type: String,
        default: 'Saved Route'
    },

    preference: {
        type: String,
        enum: [
            'wheelchair',
            'avoid-high',
            'minimum-obstacles',
            'shortest'
        ],
        required: true
    },

    distance: {
        type: Number,
        default: 0
    },

    estimatedTime: {
        type: Number,
        default: 0
    },

    obstacleCount: {
        type: Number,
        default: 0
    },

    highSeverityCount: {
        type: Number,
        default: 0
    },

    obstacleScore: {
        type: Number,
        default: 0
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('SavedRoute', savedRouteSchema);
