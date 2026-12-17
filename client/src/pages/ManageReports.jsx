
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import API from '../api';
import './ManageReports.css';

function ManageReports() {
    const [searchParams] = useSearchParams();

    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState(() => {
        const status = searchParams.get('status');

        return ['Pending', 'Verified', 'Rejected', 'Resolved'].includes(status)
            ? status
            : 'All';
    });

    const [severityFilter, setSeverityFilter] = useState('All');
    const [categoryFilter, setCategoryFilter] = useState('All');

    const fetchReports = async () => {
        try {
            setError('');

            const token = localStorage.getItem('token');

            const response = await API.get('/reports', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setReports(response.data.reports || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load reports.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReports();
    }, []);

    const handleStatusChange = (id, newStatus) => {
        setReports((previousReports) =>
            previousReports.map((report) =>
                report._id === id
                    ? { ...report, selectedStatus: newStatus }
                    : report
            )
        );
    };

    const updateStatus = async (report) => {
        try {
            setError('');
            setMessage('');

            const token = localStorage.getItem('token');

            const response = await API.put(
                `/reports/${report._id}`,
                {
                    status: report.selectedStatus || report.status
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(
                response.data.message || 'Report status updated.'
            );

            await fetchReports();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to update report status.'
            );
        }
    };

    const getLocation = (location) => {
        if (typeof location === 'string') {
            return location || 'Not available';
        }

        if (location && typeof location === 'object') {
            return location.address || 'Not available';
        }

        return 'Not available';
    };

    const clearFilters = () => {
        setSearch('');
        setStatusFilter('All');
        setSeverityFilter('All');
        setCategoryFilter('All');
    };

    const filteredReports = reports.filter((report) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            report.title?.toLowerCase().includes(searchText) ||
            report.description?.toLowerCase().includes(searchText) ||
            getLocation(report.location).toLowerCase().includes(searchText);

        const matchesStatus =
            statusFilter === 'All' || report.status === statusFilter;

        const matchesSeverity =
            severityFilter === 'All' || report.severity === severityFilter;

        const matchesCategory =
            categoryFilter === 'All' || report.category === categoryFilter;

        return (
            matchesSearch &&
            matchesStatus &&
            matchesSeverity &&
            matchesCategory
        );
    });

    return (
        <div className="manage-reports-container">

            <div className="manage-reports-header">
                <h1>Manage Community Reports</h1>

                <p>
                    Review reports and update their verification status.
                </p>

                <Link to="/admin-dashboard">
                    Back to Admin Dashboard
                </Link>
            </div>

            <div className="report-filters">

                <input
                    type="text"
                    placeholder="Search by title, description or location..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="All">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="Verified">Verified</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Resolved">Resolved</option>
                </select>

                <select
                    value={severityFilter}
                    onChange={(e) => setSeverityFilter(e.target.value)}
                >
                    <option value="All">All Severities</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

                <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                >
                    <option value="All">All Categories</option>
                    <option value="Road">Road</option>
                    <option value="Footpath">Footpath</option>
                    <option value="Ramp">Ramp</option>
                    <option value="Elevator">Elevator</option>
                    <option value="Parking">Parking</option>
                    <option value="Broken Footpath">Broken Footpath</option>
                    <option value="Other">Other</option>
                </select>

                <button onClick={clearFilters}>
                    Clear Filters
                </button>

            </div>

            <p>
                Showing {filteredReports.length} of {reports.length} reports
            </p>

            {loading && <p>Loading reports...</p>}

            {error && (
                <p className="error-message">{error}</p>
            )}

            {message && (
                <p className="success-message">{message}</p>
            )}

            {!loading && !error && filteredReports.length === 0 && (
                <p>No matching reports found.</p>
            )}

            <div className="manage-reports-list">

                {filteredReports.map((report) => (
                    <div className="manage-report-card" key={report._id}>

                        <h2>{report.title}</h2>

                        <p>{report.description}</p>

                        <p>
                            <strong>Category:</strong>{' '}
                            {report.category}
                        </p>

                        <p>
                            <strong>Severity:</strong>{' '}
                            {report.severity || 'Not specified'}
                        </p>

                        <p>
                            <strong>Location:</strong>{' '}
                            {getLocation(report.location)}
                        </p>

                        <p>
                            <strong>Current Status:</strong>{' '}
                            {report.status}
                        </p>

                        <label>Update Status</label>

                        <select
                            value={report.selectedStatus || report.status}
                            onChange={(e) =>
                                handleStatusChange(
                                    report._id,
                                    e.target.value
                                )
                            }
                        >
                            <option value="Pending">Pending</option>
                            <option value="Verified">Verified</option>
                            <option value="Rejected">Rejected</option>
                            <option value="Resolved">Resolved</option>
                        </select>

                        <button onClick={() => updateStatus(report)}>
                            Update Status
                        </button>

                    </div>
                ))}

            </div>
        </div>
    );
}

export default ManageReports;
