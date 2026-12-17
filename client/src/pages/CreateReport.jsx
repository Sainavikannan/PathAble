
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    MapContainer,
    TileLayer,
    useMapEvents,
    CircleMarker,
    Popup
} from 'react-leaflet';

import 'leaflet/dist/leaflet.css';
import API from '../api';
import './CreateReport.css';

const DEFAULT_LOCATION = {
    lat: 11.0168,
    lng: 76.9558
};

// Detect map click and capture coordinates
function LocationPicker({ onLocationSelect, selectedLocation }) {

    useMapEvents({
        click(event) {
            onLocationSelect({
                lat: event.latlng.lat,
                lng: event.latlng.lng
            });
        }
    });

    return selectedLocation ? (
        <CircleMarker
            center={[selectedLocation.lat, selectedLocation.lng]}
            radius={10}
            pathOptions={{
                color: '#dc2626',
                fillColor: '#dc2626',
                fillOpacity: 0.9
            }}
        >
            <Popup>
                Selected Obstacle Location
            </Popup>
        </CircleMarker>
    ) : null;
}


function CreateReport() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Footpath',
        severity: 'Medium',
        address: '',
        latitude: '',
        longitude: ''
    });

    const [selectedLocation, setSelectedLocation] = useState(null);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [locationLoading, setLocationLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
            ...(name === 'address'
                ? { latitude: '', longitude: '' }
                : {})
        }));

        if (name === 'address') {
            setSelectedLocation(null);
        }
    };

    // Select exact location by clicking the map
    const handleMapLocationSelect = (coords) => {

        setSelectedLocation(coords);

        setFormData((previous) => ({
            ...previous,
            latitude: coords.lat.toFixed(6),
            longitude: coords.lng.toFixed(6)
        }));

        setMessage('Exact map coordinates selected successfully!');
        setError('');
    };

    // Search coordinates using address
    const handleGetCoordinates = async () => {

        if (!formData.address.trim()) {
            setError('Please enter a location address first.');
            return;
        }

        setError('');
        setMessage('');
        setLocationLoading(true);

        try {

            const url =
                `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(formData.address.trim())}`;

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error('Location search failed. Please try again.');
            }

            const data = await response.json();

            if (data.length === 0) {
                throw new Error('Location not found. Please enter a more specific address.');
            }

            const coords = {
                lat: Number(data[0].lat),
                lng: Number(data[0].lon)
            };

            setSelectedLocation(coords);

            setFormData((previous) => ({
                ...previous,
                latitude: coords.lat.toFixed(6),
                longitude: coords.lng.toFixed(6)
            }));

            setMessage('Address coordinates fetched. You can refine the location by clicking the map.');

        } catch (err) {

            setError(err.message || 'Unable to find location.');

        } finally {
            setLocationLoading(false);
        }
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setMessage('');
        setError('');

        if (!formData.latitude || !formData.longitude) {
            setError('Please select the obstacle location on the map.');
            return;
        }

        const latitude = Number(formData.latitude);
        const longitude = Number(formData.longitude);

        if (
            !Number.isFinite(latitude) ||
            !Number.isFinite(longitude) ||
            latitude < -90 || latitude > 90 ||
            longitude < -180 || longitude > 180
        ) {
            setError('Please select valid map coordinates.');
            return;
        }

        setLoading(true);

        try {

            const token = localStorage.getItem('token');

            if (!token) {
                navigate('/login');
                return;
            }

            const reportData = {
                title: formData.title,
                description: formData.description,
                category: formData.category,
                severity: formData.severity,
                location: {
                    address: formData.address,
                    latitude,
                    longitude
                }
            };

            const response = await API.post(
                '/reports',
                reportData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(
                response.data.message || 'Report submitted successfully!'
            );

            setTimeout(() => {
                navigate('/dashboard');
            }, 1500);

        } catch (err) {

            setError(
                err.response?.data?.message ||
                'Unable to create report. Please try again.'
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="report-container">
            <div className="report-card">

                <h1>Report an Obstacle</h1>

                <p>
                    Help us identify accessibility problems
                    in your community.
                </p>

                <form onSubmit={handleSubmit}>

                    <label>Report Title</label>
                    <input
                        type="text"
                        name="title"
                        placeholder="Enter report title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />

                    <label>Description</label>
                    <textarea
                        name="description"
                        placeholder="Describe the accessibility problem"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />

                    <label>Category</label>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                    >
                        <option>Road</option>
                        <option>Footpath</option>
                        <option>Ramp</option>
                        <option>Elevator</option>
                        <option>Parking</option>
                        <option>Broken Footpath</option>
                        <option>Other</option>
                    </select>

                    <label>Severity</label>
                    <select
                        name="severity"
                        value={formData.severity}
                        onChange={handleChange}
                    >
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                    </select>

                    <label>Location Address</label>
                    <input
                        type="text"
                        name="address"
                        placeholder="Example: Gandhipuram, Coimbatore"
                        value={formData.address}
                        onChange={handleChange}
                        required
                    />

                    <button
                        type="button"
                        onClick={handleGetCoordinates}
                        disabled={locationLoading}
                    >
                        {locationLoading
                            ? 'Finding Location...'
                            : 'Search Address'}
                    </button>

                    <h3 style={{ marginTop: '25px' }}>
                        Select Exact Obstacle Location
                    </h3>

                    <p>
                        Click the exact place where the accessibility
                        problem exists on the map.
                    </p>

                    <MapContainer
                        center={[
                            selectedLocation?.lat ?? DEFAULT_LOCATION.lat,
                            selectedLocation?.lng ?? DEFAULT_LOCATION.lng
                        ]}
                        zoom={14}
                        style={{
                            height: '350px',
                            width: '100%',
                            borderRadius: '10px',
                            marginBottom: '20px'
                        }}
                    >

                        <TileLayer
                            attribution='&copy; OpenStreetMap contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />

                        <LocationPicker
                            onLocationSelect={handleMapLocationSelect}
                            selectedLocation={selectedLocation}
                        />

                    </MapContainer>

                    <label>Latitude</label>
                    <input
                        type="text"
                        value={formData.latitude}
                        placeholder="Select a point on the map"
                        readOnly
                    />

                    <label>Longitude</label>
                    <input
                        type="text"
                        value={formData.longitude}
                        placeholder="Select a point on the map"
                        readOnly
                    />

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    {message && (
                        <p className="success-message">{message}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? 'Submitting...' : 'Submit Report'}
                    </button>

                </form>

                <Link to="/dashboard">
                    Back to Dashboard
                </Link>

            </div>
        </div>
    );
}

export default CreateReport;
