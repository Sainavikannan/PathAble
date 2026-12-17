
import { useEffect, useState } from 'react';
import {
    MapContainer,
    TileLayer,
    CircleMarker,
    Popup,
    useMap
} from 'react-leaflet';

import 'leaflet/dist/leaflet.css';
import API from '../api';

function MapBounds({ reports }) {
    const map = useMap();

    useEffect(() => {
        if (reports.length > 0) {
            const bounds = reports.map((report) => [
                report.latitude,
                report.longitude
            ]);

            map.fitBounds(bounds, {
                padding: [40, 40],
                maxZoom: 13
            });
        }
    }, [reports, map]);

    return null;
}

function AccessibilityMap() {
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
                    'Unable to load accessibility reports.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    const validReports = reports
        .map((report) => {
            const latitude = Number(
                report.latitude ?? report.location?.latitude
            );

            const longitude = Number(
                report.longitude ?? report.location?.longitude
            );

            return {
                ...report,
                latitude,
                longitude
            };
        })
        .filter((report) =>
            Number.isFinite(report.latitude) &&
            Number.isFinite(report.longitude) &&
            report.latitude >= -90 &&
            report.latitude <= 90 &&
            report.longitude >= -180 &&
            report.longitude <= 180
        );

    const getLocation = (location) => {
        if (typeof location === 'string') {
            return location;
        }

        return location?.address || 'Not available';
    };

    // Marker color based on severity
    const getMarkerColor = (severity) => {
        switch (severity) {
            case 'Low':
                return '#16a34a';
            case 'Medium':
                return '#e99b18';
            case 'High':
                return '#dc2626';
            default:
                return '#64748b';
        }
    };

    return (
        <div style={{
            padding: '30px 5%',
            background: '#f3f7f6',
            minHeight: '100vh'
        }}>
            <h1 style={{ color: '#123c3a' }}>
                Accessibility Map
            </h1>

            <p>
                Explore reported accessibility issues around your community.
            </p>

            {loading && <p>Loading reports...</p>}

            {error && (
                <p style={{ color: 'red' }}>{error}</p>
            )}

            {!loading && !error && (
                <>
                    <p>
                        Total reports: {reports.length} |
                        Locations on map: {validReports.length}
                    </p>

                    <div style={{
                        display: 'flex',
                        gap: '20px',
                        flexWrap: 'wrap',
                        marginBottom: '15px'
                    }}>
                        <span style={{ color: '#16a34a' }}>● Low</span>
                        <span style={{ color: '#e99b18' }}>● Medium</span>
                        <span style={{ color: '#dc2626' }}>● High</span>
                    </div>
                </>
            )}

            <div style={{
                height: '500px',
                width: '100%',
                borderRadius: '12px',
                overflow: 'hidden',
                border: '1px solid #ddd'
            }}>
                <MapContainer
                    center={[11.0168, 76.9558]}
                    zoom={13}
                    style={{ height: '100%', width: '100%' }}
                >
                    <TileLayer
                        attribution='&copy; OpenStreetMap contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    <MapBounds reports={validReports} />

                    {validReports.map((report) => (
                        <CircleMarker
                            key={report._id}
                            center={[
                                report.latitude,
                                report.longitude
                            ]}
                            radius={9}
                            pathOptions={{
                                color: getMarkerColor(report.severity),
                                fillColor: getMarkerColor(report.severity),
                                fillOpacity: 0.8
                            }}
                        >
                            <Popup>
                                <strong>{report.title}</strong>
                                <br />
                                {report.description}
                                <br />
                                <strong>Category:</strong> {report.category}
                                <br />
                                <strong>Severity:</strong> {report.severity || 'Not specified'}
                                <br />
                                <strong>Status:</strong> {report.status}
                                <br />
                                <strong>Location:</strong>{' '}
                                {getLocation(report.location)}
                            </Popup>
                        </CircleMarker>
                    ))}
                </MapContainer>
            </div>
        </div>
    );
}

export default AccessibilityMap;
