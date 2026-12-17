
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import './ViewReports.css';

function ViewReports() {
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
                    'Unable to load reports.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    return (
        <div className="view-reports-container">

            <div className="view-reports-header">
                <h1>Community Reports</h1>
                <p>Explore accessibility issues reported by the community.</p>

                <Link to="/dashboard">
                    Back to Dashboard
                </Link>
            </div>

            {loading && <p>Loading reports...</p>}

            {error && <p className="error-message">{error}</p>}

            {!loading && !error && reports.length === 0 && (
                <p className="empty-message">
                    No reports found. Be the first to report an obstacle!
                </p>
            )}

            <div className="reports-grid">

                {reports.map((report) => (
                    <div className="report-item" key={report._id}>

                        <h2>{report.title}</h2>

                        <p>{report.description}</p>

                        <p>
                            <strong>Category:</strong> {report.category}
                        </p>

                        <p>
                            <strong>Severity:</strong> {report.severity}
                        </p>

                        <p>
                            <strong>Location:</strong>{' '}
                            {report.location?.address || 'Not available'}
                        </p>

                        <p>
                            <strong>Status:</strong>{' '}
                            <span className={`status ${report.status?.toLowerCase()}`}>
                                {report.status}
                            </span>
                        </p>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default ViewReports;
