
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import CreateReport from './pages/CreateReport';
import ViewReports from './pages/ViewReports';
import ManageReports from './pages/ManageReports';
import AccessibilityMap from './pages/AccessibilityMap';
import AccessibleRoutes from './pages/AccessibleRoutes';
import SavedRoutes from './pages/SavedRoutes';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

import './App.css';

function Home() {
    return (
        <div className="app">
            <nav className="navbar">
                <div className="logo">PathAble</div>

                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#features">Features</a>
                    <a href="#about">About</a>

                    <Link to="/accessible-routes">
                        Accessible Routes
                    </Link>

                    <Link to="/login">Login</Link>

                    <Link to="/register" className="nav-button">
                        Get Started
                    </Link>
                </div>
            </nav>

            <section className="hero" id="home">
                <div className="hero-content">
                    <h1>
                        Making Every Path
                        <br />
                        <span>Accessible for Everyone</span>
                    </h1>

                    <p>
                        PathAble is a community-powered platform that helps
                        people discover accessibility barriers and build
                        more inclusive communities.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/register" className="primary-btn">
                            Get Started
                        </Link>

                        <Link to="/login" className="secondary-btn">
                            Login
                        </Link>
                    </div>
                </div>
            </section>

            <section className="features" id="features">
                <h2>Our Features</h2>

                <div className="feature-container">

                    <div className="feature-card">
                        <h3>Report Accessibility Issues</h3>
                        <p>
                            Report broken footpaths, blocked pathways
                            and accessibility obstacles.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>Interactive Accessibility Map</h3>
                        <p>
                            Explore reported accessibility issues
                            through an interactive map.
                        </p>
                        <Link to="/accessibility-map">
                            Explore Map
                        </Link>
                    </div>

                    <div className="feature-card">
                        <h3>Accessible Routes</h3>
                        <p>
                            Find routes based on accessibility
                            preferences and reported obstacles.
                        </p>
                        <Link to="/accessible-routes">
                            Find Routes
                        </Link>
                    </div>

                    <div className="feature-card">
                        <h3>Community Driven</h3>
                        <p>
                            Help create safer and more accessible
                            communities for everyone.
                        </p>
                    </div>

                </div>
            </section>

            <section className="about" id="about">
                <h2>About PathAble</h2>
                <p>
                    Our mission is to make public spaces more inclusive
                    by connecting communities through accessibility
                    information and reporting.
                </p>
            </section>

            <footer>
                <p>© 2026 PathAble. Building an accessible future.</p>
            </footer>
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin-dashboard"
                    element={
                        <AdminRoute>
                            <AdminDashboard />
                        </AdminRoute>
                    }
                />

                <Route
                    path="/create-report"
                    element={
                        <ProtectedRoute>
                            <CreateReport />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/view-reports"
                    element={
                        <ProtectedRoute>
                            <ViewReports />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/manage-reports"
                    element={
                        <AdminRoute>
                            <ManageReports />
                        </AdminRoute>
                    }
                />

                <Route
                    path="/accessibility-map"
                    element={
                        <ProtectedRoute>
                            <AccessibilityMap />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/accessible-routes"
                    element={
                        <ProtectedRoute>
                            <AccessibleRoutes />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/saved-routes"
                    element={
                        <ProtectedRoute>
                            <SavedRoutes />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
