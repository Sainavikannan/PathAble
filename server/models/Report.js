
const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        enum: [
            'Road',
            'Footpath',
            'Ramp',
            'Elevator',
            'Parking',
            'Other',
            'Broken Footpath'
        ],
        required: true
    },
    location: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    latitude: {
        type: Number
    },
    longitude: {
        type: Number
    },
    severity: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Medium'
    },
    image: {
        type: String,
        default: ''
    },
    status: {
        type: String,
        enum: ['Pending', 'Verified', 'Rejected', 'Resolved'],
        default: 'Pending'
    },
    reportedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Report', reportSchema);
