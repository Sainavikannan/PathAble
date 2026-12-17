
import { useEffect, useState } from 'react';
import API from '../api';
import './SavedRoutes.css';

function SavedRoutes() {
    const [routes, setRoutes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    const fetchSavedRoutes = async () => {
        try {
            const token = localStorage.getItem('token');

            const response = await API.get('/saved-routes', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setRoutes(response.data.savedRoutes);
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Unable to load saved routes.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSavedRoutes();
    }, []);

    const handleDelete = async (routeId) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this saved route?'
        );

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem('token');

            await API.delete(`/saved-routes/${routeId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setRoutes(previousRoutes =>
                previousRoutes.filter(route => route._id !== routeId)
            );

            setMessage('Saved route deleted successfully!');
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Unable to delete saved route.'
            );
        }
    };

    if (loading) {
        return <div className="saved-routes-container">
            Loading saved routes...
        </div>;
    }

    return (
        <div className="saved-routes-container">
            <div className="saved-routes-header">
                <h1>My Saved Routes</h1>
                <p>View and manage your favourite accessible routes.</p>
            </div>

            {message && (
                <p className="saved-route-message">{message}</p>
            )}

            {routes.length === 0 ? (
                <div className="no-saved-routes">
                    <h2>No Saved Routes Found</h2>
                    <p>
                        Search for an accessible route and save it
                        to see it here.
                    </p>
                </div>
            ) : (
                <div className="saved-routes-list">
                    {routes.map(route => (
                        <div className="saved-route-card" key={route._id}>
                            <h2>{route.routeName}</h2>

                            <p>
                                <strong>Starting Location:</strong>{' '}
                                {route.startLocation}
                            </p>

                            <p>
                                <strong>Destination:</strong>{' '}
                                {route.destination}
                            </p>

                            <p>
                                <strong>Preference:</strong>{' '}
                                {route.preference}
                            </p>

                            <div className="saved-route-stats">
                                <div>
                                    <strong>{route.distance} km</strong>
                                    <span>Distance</span>
                                </div>

                                <div>
                                    <strong>{route.estimatedTime} min</strong>
                                    <span>Estimated Time</span>
                                </div>

                                <div>
                                    <strong>{route.obstacleCount}</strong>
                                    <span>Obstacles</span>
                                </div>

                                <div>
                                    <strong>{route.highSeverityCount}</strong>
                                    <span>High Severity</span>
                                </div>
                            </div>

                            <p>
                                <strong>Obstacle Score:</strong>{' '}
                                {route.obstacleScore}
                            </p>

                            <button
                                className="delete-saved-route"
                                onClick={() => handleDelete(route._id)}
                            >
                                Delete Route
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default SavedRoutes;
