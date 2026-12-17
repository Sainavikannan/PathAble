
const Report = require('../models/Report');
const User = require('../models/User');

// Create Report
const createReport = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            location,
            latitude,
            longitude,
            image,
            severity
        } = req.body;

        if (
            !title ||
            !description ||
            !category ||
            !location
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields'
            });
        }

        const report = await Report.create({
            title,
            description,
            category,
            location,
            latitude,
            longitude,
            image,
            severity,
            reportedBy: req.user._id
        });

        res.status(201).json({
            success: true,
            message: 'Report created successfully',
            report
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Reports
const getAllReports = async (req, res) => {
    try {
        console.log('GET ALL REPORTS FUNCTION CALLED');

        // Fetch raw reports directly from MongoDB
        const reports = await Report.collection
            .find({})
            .sort({ createdAt: -1 })
            .toArray();

        // Debug: Check raw location data
        console.log(
            'RAW LOCATION DATA:',
            reports.map(report => ({
                title: report.title,
                location: report.location
            }))
        );

        // Get user details
        const userIds = [
            ...new Set(
                reports
                    .filter(report => report.reportedBy)
                    .map(report => report.reportedBy.toString())
            )
        ];

        const users = await User.find({
            _id: { $in: userIds }
        })
            .select('name email')
            .lean();

        const userMap = new Map(
            users.map(user => [
                user._id.toString(),
                user
            ])
        );

        // Format reports
        const formattedReports = reports.map(report => ({
            ...report,
            reportedBy: report.reportedBy
                ? userMap.get(report.reportedBy.toString()) || null
                : null,
            location: report.location ?? 'Not available'
        }));

        res.json({
            success: true,
            count: formattedReports.length,
            reports: formattedReports
        });

    } catch (error) {
        console.error('GET REPORTS ERROR:', error.message);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Report Status
const updateReportStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            'Pending',
            'Verified',
            'Rejected',
            'Resolved'
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid report status'
            });
        }

        const report = await Report.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!report) {
            return res.status(404).json({
                success: false,
                message: 'Report not found'
            });
        }

        res.json({
            success: true,
            message: 'Report status updated successfully',
            report
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createReport,
    getAllReports,
    updateReportStatus
};
