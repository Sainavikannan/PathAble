
import { useEffect, useState } from 'react';

import {
    MapContainer,
    TileLayer,
    useMap,
    CircleMarker,
    Popup,
    Polyline
} from 'react-leaflet';

import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';

const OBSTACLE_DISTANCE = 30;

// Calculate distance between obstacle and route segment
function getDistanceFromSegment(point, start, end) {
    const latitude = point.lat;
    const scaleX = 111320 * Math.cos(latitude * Math.PI / 180);

    const px = point.lng * scaleX;
    const py = point.lat * 110540;

    const sx = start.lng * scaleX;
    const sy = start.lat * 110540;

    const ex = end.lng * scaleX;
    const ey = end.lat * 110540;

    const dx = ex - sx;
    const dy = ey - sy;

    const lengthSquared = dx * dx + dy * dy;

    let t = 0;

    if (lengthSquared !== 0) {
        t = ((px - sx) * dx + (py - sy) * dy) / lengthSquared;
        t = Math.max(0, Math.min(1, t));
    }

    const nearestX = sx + t * dx;
    const nearestY = sy + t * dy;

    return Math.sqrt(
        Math.pow(px - nearestX, 2) +
        Math.pow(py - nearestY, 2)
    );
}

// Check whether an obstacle is near the route
function isObstacleNearRoute(report, coordinates) {
    const lat = Number(
        report.latitude ?? report.location?.latitude
    );

    const lng = Number(
        report.longitude ?? report.location?.longitude
    );

    if (
        !Number.isFinite(lat) ||
        !Number.isFinite(lng) ||
        lat < -90 || lat > 90 ||
        lng < -180 || lng > 180
    ) {
        return false;
    }

    const obstacle = { lat, lng };

    for (let i = 0; i < coordinates.length - 1; i++) {
        const distance = getDistanceFromSegment(
            obstacle,
            coordinates[i],
            coordinates[i + 1]
        );

        if (distance <= OBSTACLE_DISTANCE) {
            return true;
        }
    }

    return false;
}

// Calculate severity-based obstacle score
function getObstacleScore(obstacles) {
    return obstacles.reduce((score, report) => {
        if (report.severity === 'High') return score + 3;
        if (report.severity === 'Medium') return score + 2;
        if (report.severity === 'Low') return score + 1;

        return score + 1;
    }, 0);
}

// Compare available routes
function RouteControl({
    startCoords,
    destinationCoords,
    reports,
    onRoutesCompared
}) {
    const map = useMap();

    useEffect(() => {
        if (!startCoords || !destinationCoords) return;

        onRoutesCompared([]);

        const routingControl = L.Routing.control({
            waypoints: [
                L.latLng(startCoords.lat, startCoords.lng),
                L.latLng(destinationCoords.lat, destinationCoords.lng)
            ],
            routeWhileDragging: false,
            show: true,
            addWaypoints: false,
            draggableWaypoints: false,
            fitSelectedRoutes: true,
            lineOptions: {
                styles: [{
                    color: '#16877e',
                    weight: 6,
                    opacity: 0.8
                }]
            }
        }).addTo(map);

        const handleRoutesFound = (event) => {
            const routes = event.routes || [];

            const comparisons = routes.map((route, index) => {
                const nearbyObstacles = reports.filter((report) => {
                    return (
                        report.status === 'Verified' &&
                        isObstacleNearRoute(
                            report,
                            route.coordinates || []
                        )
                    );
                });

                return {
                    routeNumber: index + 1,
                    name: route.name || `Route ${index + 1}`,
                    distance: route.summary?.totalDistance || 0,
                    time: route.summary?.totalTime || 0,
                    obstacles: nearbyObstacles,
                    obstacleCount: nearbyObstacles.length,
                    highSeverityCount: nearbyObstacles.filter(
                        report => report.severity === 'High'
                    ).length,
                    score: getObstacleScore(nearbyObstacles),
                    coordinates: route.coordinates
                };
            });

            onRoutesCompared(comparisons);
        };

        routingControl.on('routesfound', handleRoutesFound);

        return () => {
            routingControl.off('routesfound', handleRoutesFound);
            map.removeControl(routingControl);
        };

    }, [
        map,
        startCoords,
        destinationCoords,
        reports,
        onRoutesCompared
    ]);

    return null;
}

// Display verified obstacle markers and warnings
function ReportMarkers({ reports, recommendedRoute }) {
    return (
        <>
            {reports.map((report) => {
                const lat = Number(
                    report.latitude ?? report.location?.latitude
                );

                const lng = Number(
                    report.longitude ?? report.location?.longitude
                );

                if (
                    !Number.isFinite(lat) ||
                    !Number.isFinite(lng) ||
                    lat < -90 || lat > 90 ||
                    lng < -180 || lng > 180 ||
                    report.status !== 'Verified'
                ) {
                    return null;
                }

                const color =
                    report.severity === 'High'
                        ? '#dc2626'
                        : report.severity === 'Medium'
                        ? '#e99b18'
                        : report.severity === 'Low'
                        ? '#16a34a'
                        : '#808080';

                const location =
                    typeof report.location === 'object'
                        ? report.location?.address
                        : report.location;

                const nearRecommendedRoute =
                    recommendedRoute?.coordinates?.length > 1 &&
                    isObstacleNearRoute(
                        report,
                        recommendedRoute.coordinates
                    );

                const isHighSeverityNearRoute =
                    report.severity === 'High' &&
                    nearRecommendedRoute;

                return (
                    <CircleMarker
                        key={report._id}
                        center={[lat, lng]}
                        radius={isHighSeverityNearRoute ? 12 : 9}
                        pathOptions={{
                            color,
                            fillColor: color,
                            fillOpacity: 0.9,
                            weight: isHighSeverityNearRoute ? 4 : 2
                        }}
                    >
                        <Popup>
                            <strong>{report.title}</strong>
                            <br />
                            {report.description}
                            <br />
                            Severity: {report.severity || 'Not specified'}
                            <br />
                            Location: {location || 'Not available'}
                            <br />
                            Status: {report.status}

                            {isHighSeverityNearRoute && (
                                <p style={{
                                    color: '#dc2626',
                                    fontWeight: 'bold',
                                    marginTop: '10px'
                                }}>
                                    WARNING: High severity obstacle
                                    detected near the recommended route!
                                </p>
                            )}
                        </Popup>
                    </CircleMarker>
                );
            })}
        </>
    );
}

// Select recommended route according to user preference
function selectRecommendedRoute(routes, preference) {
    if (routes.length === 0) return null;

    const sortedRoutes = [...routes];

    if (preference === 'shortest') {
        sortedRoutes.sort((a, b) => a.distance - b.distance);
        return sortedRoutes[0];
    }

    if (preference === 'minimum-obstacles') {
        sortedRoutes.sort((a, b) => {
            if (a.obstacleCount !== b.obstacleCount) {
                return a.obstacleCount - b.obstacleCount;
            }

            return a.score - b.score;
        });

        return sortedRoutes[0];
    }

    if (preference === 'avoid-high') {
        const routesWithoutHigh = sortedRoutes.filter(
            route => route.highSeverityCount === 0
        );

        const candidates = routesWithoutHigh.length > 0
            ? routesWithoutHigh
            : sortedRoutes;

        candidates.sort((a, b) => {
            if (a.highSeverityCount !== b.highSeverityCount) {
                return a.highSeverityCount - b.highSeverityCount;
            }

            return a.score - b.score;
        });

        return candidates[0];
    }

    // Wheelchair-friendly preference
    const wheelchairRoutes = sortedRoutes.filter(
        route => route.highSeverityCount === 0
    );

    const candidates = wheelchairRoutes.length > 0
        ? wheelchairRoutes
        : sortedRoutes;

    candidates.sort((a, b) => {
        if (a.score !== b.score) {
            return a.score - b.score;
        }

        return a.obstacleCount - b.obstacleCount;
    });

    return candidates[0];
}

function RoutingMap({
    startCoords,
    destinationCoords,
    routePreference,
    startLocation,
    destination
}) {
    const [reports, setReports] = useState([]);
    const [routeComparisons, setRouteComparisons] = useState([]);

    const [saving, setSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState('');

    // Fetch community reports
    useEffect(() => {
        const fetchReports = async () => {
            try {
                const token = localStorage.getItem('token');

                const response = await fetch(
                    'http://localhost:5000/api/reports',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                if (!response.ok) {
                    throw new Error('Unable to fetch reports');
                }

                const data = await response.json();
                setReports(data.reports || []);

            } catch (error) {
                console.error('Report loading error:', error);
            }
        };

        fetchReports();
    }, []);

    const recommendedRoute = selectRecommendedRoute(
        routeComparisons,
        routePreference
    );

    const noSafeRoute =
        routeComparisons.length > 0 &&
        routeComparisons.every(
            route => route.highSeverityCount > 0
        );

    const recommendedHighObstacles =
        recommendedRoute?.obstacles?.filter(
            report => report.severity === 'High'
        ) || [];

    const preferenceLabels = {
        wheelchair: 'Wheelchair-friendly',
        'avoid-high': 'Avoid High Severity Obstacles',
        'minimum-obstacles': 'Minimum Obstacles',
        shortest: 'Shortest Distance'
    };

    // Save recommended route to database
    const handleSaveRoute = async () => {
        if (!recommendedRoute) {
            setSaveMessage('No recommended route available.');
            return;
        }

        try {
            setSaving(true);
            setSaveMessage('');

            const token = localStorage.getItem('token');

            const response = await fetch(
                'http://localhost:5000/api/saved-routes',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        startLocation,
                        destination,
                        startCoords,
                        destinationCoords,
                        routeName: `Route ${recommendedRoute.routeNumber}`,
                        preference: routePreference,
                        distance: Number(
                            (recommendedRoute.distance / 1000).toFixed(2)
                        ),
                        estimatedTime: Math.round(
                            recommendedRoute.time / 60
                        ),
                        obstacleCount: recommendedRoute.obstacleCount,
                        highSeverityCount: recommendedRoute.highSeverityCount,
                        obstacleScore: recommendedRoute.score
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Unable to save route.'
                );
            }

            setSaveMessage('Route saved successfully!');

        } catch (error) {
            setSaveMessage(error.message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="routing-map">

            <h3>
                Selected Preference: {
                    preferenceLabels[routePreference] || 'Wheelchair-friendly'
                }
            </h3>

            <MapContainer
                center={[11.0168, 76.9558]}
                zoom={13}
                style={{
                    height: '450px',
                    width: '100%'
                }}
            >
                <TileLayer
                    attribution='&copy; OpenStreetMap contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <RouteControl
                    startCoords={startCoords}
                    destinationCoords={destinationCoords}
                    reports={reports}
                    onRoutesCompared={setRouteComparisons}
                />

                {recommendedRoute?.coordinates?.length > 0 && (
                    <Polyline
                        positions={recommendedRoute.coordinates.map(
                            point => [point.lat, point.lng]
                        )}
                        pathOptions={{
                            color: '#16a34a',
                            weight: 8,
                            opacity: 0.95
                        }}
                    />
                )}

                <ReportMarkers
                    reports={reports}
                    recommendedRoute={recommendedRoute}
                />

            </MapContainer>

            {/* Route comparison panel */}
            <div style={{
                marginTop: '20px',
                padding: '20px',
                background: '#e8f5e9',
                borderRadius: '10px'
            }}>

                <h2>Route-wise Obstacle Comparison</h2>

                {routeComparisons.length === 0 ? (
                    <p>Calculating route obstacle comparison...</p>
                ) : (
                    <>
                        {recommendedRoute && (
                            <div style={{
                                padding: '15px',
                                background: 'white',
                                borderRadius: '8px',
                                marginBottom: '20px',
                                borderLeft: '5px solid #16a34a'
                            }}>
                                <h3>Recommended Route</h3>

                                <h2 style={{ color: '#16877e' }}>
                                    Route {recommendedRoute.routeNumber}
                                </h2>

                                <p>{recommendedRoute.name}</p>

                                {noSafeRoute &&
                                recommendedRoute.highSeverityCount > 0 ? (
                                    <p style={{ color: '#dc2626' }}>
                                        Warning: All available routes contain
                                        High severity obstacles. This is the
                                        best available fallback based on your
                                        selected preference, not a confirmed
                                        safe route.
                                    </p>
                                ) : (
                                    <p style={{ color: '#15803d' }}>
                                        No High severity obstacles detected
                                        on this selected route.
                                    </p>
                                )}

                                <p>
                                    Preference: {
                                        preferenceLabels[routePreference]
                                    }
                                </p>

                                <strong>
                                    Green line indicates the recommended route.
                                </strong>

                                {/* Save Route Button */}
                                <button
                                    onClick={handleSaveRoute}
                                    disabled={saving}
                                    style={{
                                        display: 'block',
                                        marginTop: '15px',
                                        padding: '12px 20px',
                                        background: '#16877e',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '8px',
                                        cursor: saving ? 'not-allowed' : 'pointer'
                                    }}
                                >
                                    {saving ? 'Saving...' : 'Save This Route'}
                                </button>

                                {saveMessage && (
                                    <p style={{
                                        marginTop: '10px',
                                        color: saveMessage.includes('successfully')
                                            ? '#15803d'
                                            : '#dc2626'
                                    }}>
                                        {saveMessage}
                                    </p>
                                )}
                            </div>
                        )}

                        {recommendedHighObstacles.length > 0 && (
                            <div style={{
                                padding: '15px',
                                marginBottom: '20px',
                                background: '#fee2e2',
                                border: '1px solid #dc2626',
                                borderRadius: '8px',
                                color: '#991b1b'
                            }}>
                                <h3>High Severity Obstacle Warning</h3>

                                <p>
                                    {recommendedHighObstacles.length}
                                    {' '}High severity obstacle(s) detected
                                    near the recommended route.
                                </p>

                                {recommendedHighObstacles.map(report => (
                                    <p key={report._id}>
                                        {report.title}
                                    </p>
                                ))}
                            </div>
                        )}

                        {routeComparisons.map((route) => (
                            <div
                                key={route.routeNumber}
                                style={{
                                    marginTop: '15px',
                                    padding: '15px',
                                    background: 'white',
                                    borderRadius: '8px',
                                    borderLeft:
                                        route.routeNumber === recommendedRoute?.routeNumber
                                            ? '5px solid #16a34a'
                                            : '5px solid #d1d5db'
                                }}
                            >
                                <h3>
                                    Route {route.routeNumber}: {route.name}
                                </h3>

                                {route.routeNumber === recommendedRoute?.routeNumber && (
                                    <strong style={{ color: '#16877e' }}>
                                        Recommended Route
                                    </strong>
                                )}

                                <p>
                                    Distance: {
                                        (route.distance / 1000).toFixed(2)
                                    } km
                                </p>

                                <p>
                                    Estimated time: {
                                        Math.round(route.time / 60)
                                    } min
                                </p>

                                <p>
                                    Verified obstacles: {route.obstacleCount}
                                </p>

                                <p>
                                    High severity obstacles: {
                                        route.highSeverityCount
                                    }
                                </p>

                                <p>
                                    Obstacle score: {route.score}
                                </p>

                                {route.obstacles.length > 0 ? (
                                    route.obstacles.map(report => (
                                        <div
                                            key={report._id}
                                            style={{
                                                padding: '10px',
                                                marginTop: '10px',
                                                background: '#fff1f0',
                                                borderRadius: '6px'
                                            }}
                                        >
                                            <strong>{report.title}</strong>
                                            <p>
                                                Severity: {
                                                    report.severity || 'Not specified'
                                                }
                                            </p>
                                        </div>
                                    ))
                                ) : (
                                    <p style={{ color: 'green' }}>
                                        No verified obstacles detected
                                        within 30 metres.
                                    </p>
                                )}
                            </div>
                        ))}
                    </>
                )}

                <p style={{
                    marginTop: '15px',
                    fontSize: '13px',
                    color: '#52615f'
                }}>
                    Recommendations are based on verified community
                    obstacle reports within 30 metres of available routes.
                    They do not guarantee complete wheelchair accessibility.
                </p>

            </div>

        </div>
    );
}

export default RoutingMap;
