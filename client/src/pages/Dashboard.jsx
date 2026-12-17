
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api';
import './Dashboard.css';

function Dashboard() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem('user'));

    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAllReports = async () => {
            try {
                const token = localStorage.getItem('token');

                const response = await API.get('/reports', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const allReports = response.data.reports || [];

                setReports(allReports);

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    'Unable to load community reports.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchAllReports();
    }, []);

    const totalReports = reports.length;

    const pendingReports = reports.filter(
        report => report.status === 'Pending'
    ).length;

    const verifiedReports = reports.filter(
        report => report.status === 'Verified'
    ).length;

    const resolvedReports = reports.filter(
        report => report.status === 'Resolved'
    ).length;

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="dashboard-container">

            <nav className="navbar">
                <h2>PathAble</h2>
                <button onClick={handleLogout}>Logout</button>
            </nav>

            <div className="dashboard-content">

                <h1>
                    Welcome, {user?.name || 'User'}!
                </h1>

                <p>
                    Your journey towards accessible communities starts here.
                </p>

                <h2>Community Report Statistics</h2>

                {loading && <p>Loading community reports...</p>}

                {error && (
                    <p style={{ color: 'red' }}>{error}</p>
                )}

                {!loading && !error && (
                    <div className="user-statistics">

                        <div className="user-stat-card">
                            <h3>Total Community Reports</h3>
                            <h1>{totalReports}</h1>
                        </div>

                        <div className="user-stat-card">
                            <h3>Pending Reports</h3>
                            <h1>{pendingReports}</h1>
                        </div>

                        <div className="user-stat-card">
                            <h3>Verified Reports</h3>
                            <h1>{verifiedReports}</h1>
                        </div>

                        <div className="user-stat-card">
                            <h3>Resolved Reports</h3>
                            <h1>{resolvedReports}</h1>
                        </div>

                    </div>
                )}

                <div className="dashboard-cards">

                    <div className="dashboard-card">
                        <h2>Report an Obstacle</h2>
                        <p>
                            Report broken footpaths, blocked pathways
                            and other accessibility issues.
                        </p>
                        <button onClick={() => navigate('/create-report')}>
                            Create Report
                        </button>
                    </div>

                    <div className="dashboard-card">
                        <h2>View Reports</h2>
                        <p>
                            Explore accessibility issues reported
                            by the community.
                        </p>
                        <button onClick={() => navigate('/view-reports')}>
                            View Reports
                        </button>
                    </div>

                    <div className="dashboard-card">
                        <h2>Accessibility Map</h2>
                        <p>
                            Explore reported accessibility issues
                            on an interactive community map.
                        </p>
                        <button onClick={() => navigate('/accessibility-map')}>
                            Explore Map
                        </button>
                    </div>

                    <div className="dashboard-card">
                        <h2>Accessible Routes</h2>
                        <p>
                            Discover routes that support accessible travel.
                        </p>
                        <button onClick={() => navigate('/accessible-routes')}>
                            Find Routes
                        </button>
                    </div>

                    <div className="dashboard-card">
                        <h2>My Saved Routes</h2>
                        <p>
                            View and manage your favourite saved accessible routes.
                        </p>
                        <button onClick={() => navigate('/saved-routes')}>
                            View Saved Routes
                        </button>
                    </div>

                </div>

                <Link to="/">Back to Home</Link>

            </div>
        </div>
    );
}

export default Dashboard;
