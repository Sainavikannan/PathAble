
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import './AdminDashboard.css';

function AdminDashboard() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem('user'));

    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchReports = async () => {
            try {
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
                    'Unable to load report statistics.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    const totalReports = reports.length;

    const pendingReports = reports.filter(
        report => report.status === 'Pending'
    ).length;

    const verifiedReports = reports.filter(
        report => report.status === 'Verified'
    ).length;

    const rejectedReports = reports.filter(
        report => report.status === 'Rejected'
    ).length;

    const resolvedReports = reports.filter(
        report => report.status === 'Resolved'
    ).length;

    const highSeverityReports = reports.filter(
        report => report.severity === 'High'
    ).length;

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="admin-dashboard-container">

            <nav className="navbar">
                <h2>PathAble Admin</h2>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </nav>

            <div className="admin-dashboard-content">

                <h1>
                    Welcome, {user?.name || 'Admin'}!
                </h1>

                <p>
                    Manage community accessibility reports.
                </p>

                <h2>Report Statistics</h2>

                {loading && <p>Loading statistics...</p>}

                {error && (
                    <p style={{ color: 'red' }}>{error}</p>
                )}

                {!loading && !error && (
                    <div className="admin-statistics">

                        <div className="stat-card">
                            <h3>Total Reports</h3>
                            <h1>{totalReports}</h1>
                        </div>

                        <div className="stat-card">
                            <h3>Pending</h3>
                            <h1>{pendingReports}</h1>
                        </div>

                        <div className="stat-card">
                            <h3>Verified</h3>
                            <h1>{verifiedReports}</h1>
                        </div>

                        <div className="stat-card">
                            <h3>Rejected</h3>
                            <h1>{rejectedReports}</h1>
                        </div>

                        <div className="stat-card">
                            <h3>Resolved</h3>
                            <h1>{resolvedReports}</h1>
                        </div>

                        <div className="stat-card">
                            <h3>High Severity</h3>
                            <h1>{highSeverityReports}</h1>
                        </div>

                    </div>
                )}

                <h2>Admin Actions</h2>

                <div className="admin-dashboard-cards">

                    <div className="admin-dashboard-card">
                        <h2>Manage Reports</h2>
                        <p>
                            Review and manage all user-submitted reports.
                        </p>
                        <button onClick={() => navigate('/manage-reports')}>
                            View All Reports
                        </button>
                    </div>

                    <div className="admin-dashboard-card">
                        <h2>Verify Reports</h2>
                        <p>
                            Verify reported accessibility obstacles.
                        </p>
                        <button onClick={() => navigate('/manage-reports?status=Pending')}>
                            Verify Reports
                        </button>
                    </div>

                    <div className="admin-dashboard-card">
                        <h2>Resolved Issues</h2>
                        <p>
                            Monitor accessibility issues that have been resolved.
                        </p>
                        <button onClick={() => navigate('/manage-reports?status=Resolved')}>
                            View Resolved Issues
                        </button>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default AdminDashboard;
