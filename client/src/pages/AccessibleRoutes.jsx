
import { useState } from 'react';
import RoutingMap from '../components/RoutingMap';
import './AccessibleRoutes.css';

function AccessibleRoutes() {
    const [startLocation, setStartLocation] = useState('');
    const [destination, setDestination] = useState('');

    const [startCoords, setStartCoords] = useState(null);
    const [destinationCoords, setDestinationCoords] = useState(null);

    const [routePreference, setRoutePreference] = useState('wheelchair');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const getCoordinates = async (location) => {
        const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(location)}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Location search failed. Please try again.');
        }

        const data = await response.json();

        if (data.length === 0) {
            throw new Error(`Location not found: ${location}`);
        }

        return {
            lat: Number(data[0].lat),
            lng: Number(data[0].lon)
        };
    };

    const handleSearch = async (e) => {
        e.preventDefault();

        if (!startLocation.trim() || !destination.trim()) {
            setError('Please enter both starting location and destination.');
            return;
        }

        setLoading(true);
        setError('');

        setStartCoords(null);
        setDestinationCoords(null);

        try {
            const start = await getCoordinates(startLocation.trim());
            const end = await getCoordinates(destination.trim());

            setStartCoords(start);
            setDestinationCoords(end);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="accessible-routes-container">

            <div className="routes-header">
                <h1>Accessible Routes</h1>
                <p>
                    Find routes that support safe and accessible travel.
                </p>
            </div>

            <form
                className="route-search-form"
                onSubmit={handleSearch}
            >

                <div className="route-input-group">
                    <label>Starting Location</label>

                    <input
                        type="text"
                        placeholder="Example: Gandhipuram, Coimbatore"
                        value={startLocation}
                        onChange={(e) => setStartLocation(e.target.value)}
                    />
                </div>

                <div className="route-input-group">
                    <label>Destination</label>

                    <input
                        type="text"
                        placeholder="Example: Town Hall, Coimbatore"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                    />
                </div>

                <div className="route-input-group">
                    <label>Accessibility Preference</label>

                    <select
                        value={routePreference}
                        onChange={(e) => setRoutePreference(e.target.value)}
                    >
                        <option value="wheelchair">
                            Wheelchair-friendly
                        </option>

                        <option value="avoid-high">
                            Avoid High Severity Obstacles
                        </option>

                        <option value="minimum-obstacles">
                            Minimum Obstacles
                        </option>

                        <option value="shortest">
                            Shortest Distance
                        </option>
                    </select>
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? 'Searching...' : 'Find Accessible Route'}
                </button>

            </form>

            {error && (
                <p style={{
                    color: 'red',
                    textAlign: 'center',
                    marginTop: '20px'
                }}>
                    {error}
                </p>
            )}

            {startCoords && destinationCoords && (
                <div className="route-result">
                    <h2>Your Route</h2>

                    <RoutingMap
                        startCoords={startCoords}
                        destinationCoords={destinationCoords}
                        routePreference={routePreference}
                        startLocation={startLocation.trim()}
                        destination={destination.trim()}
                    />
                </div>
            )}

            <div className="route-info">
                <h2>Accessibility First</h2>

                <p>
                    PathAble aims to help wheelchair users and people
                    with mobility challenges find more accessible routes.
                </p>
            </div>

        </div>
    );
}

export default AccessibleRoutes;
