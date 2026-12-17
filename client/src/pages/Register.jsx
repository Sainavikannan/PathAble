
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api';
import './Register.css';

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage('');
        setError('');
        setLoading(true);

        try {
            const response = await API.post(
                '/auth/register',
                formData
            );

            setMessage(response.data.message);

            setTimeout(() => {
                navigate('/login');
            }, 1500);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Registration failed. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-container">
            <div className="register-card">

                <h1>Create Account</h1>

                <p>
                    Join PathAble and help build
                    accessible communities.
                </p>

                <form onSubmit={handleSubmit}>

                    <label>Full Name</label>

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <label>Email Address</label>

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        name="password"
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={handleChange}
                        minLength="6"
                        required
                    />

                    {error && (
                        <p className="error-message">
                            {error}
                        </p>
                    )}

                    {message && (
                        <p className="success-message">
                            {message}
                        </p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading
                            ? 'Creating Account...'
                            : 'Register'}
                    </button>

                </form>

                <p className="login-link">
                    Already have an account?{' '}
                    <Link to="/login">Login</Link>
                </p>

                <Link to="/" className="home-link">
                    Back to Home
                </Link>

            </div>
        </div>
    );
}

export default Register;
