// Profile.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getProfile, updateProfile, changePassword } from '../services/api';
import './Profile.css'; // We'll create this CSS file

const Profile = () => {
    const { user, updateUser } = useAuth();
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        country: '',
        postal_code: ''
    });
    const [passwordData, setPasswordData] = useState({
        current_password: '',
        new_password: '',
        confirm_password: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState('profile'); // 'profile' or 'password'

    useEffect(() => {
        if (user) {
            setFormData({
                first_name: user.first_name || '',
                last_name: user.last_name || '',
                email: user.email || '',
                phone: user.profile?.phone || '',
                address: user.profile?.address || '',
                city: user.profile?.city || '',
                state: user.profile?.state || '',
                country: user.profile?.country || '',
                postal_code: user.profile?.postal_code || ''
            });
        }
    }, [user]);

    const handleProfileChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handlePasswordChange = (e) => {
        setPasswordData({
            ...passwordData,
            [e.target.name]: e.target.value
        });
    };

    // In Profile.js, check the API call
    const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
        // This calls getProfile() from api.js which uses 'accounts/profile/'
        const response = await updateProfile(formData);
        
        // Your Django returns user data directly
        localStorage.setItem("user", JSON.stringify(response.data));
        
        // If using AuthContext, update it
        if (updateUser) {
        updateUser(response.data);
        }
        
        setMessage('Profile updated successfully!');
        setTimeout(() => setMessage(''), 3000);
    } catch (err) {
        console.error('Profile update error:', err);
        setError(err.response?.data?.error || err.response?.data?.detail || 'Failed to update profile');
    } finally {
        setLoading(false);
    }
    };
    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');

        if (passwordData.new_password !== passwordData.confirm_password) {
            setError('New passwords do not match');
            setLoading(false);
            return;
        }

        try {
            await changePassword({
                current_password: passwordData.current_password,
                new_password: passwordData.new_password,
                confirm_password: passwordData.confirm_password
            });
            setMessage('Password changed successfully!');
            setPasswordData({
                current_password: '',
                new_password: '',
                confirm_password: ''
            });
            
            setTimeout(() => {
                setMessage('');
            }, 3000);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to change password');
        } finally {
            setLoading(false);
        }
    };

    if (!user) return null;

    return (
        <div className="profile-container">
            <div className="profile-header">
                <h1 className="profile-title">My Account</h1>
                <p className="profile-subtitle">Manage your personal information and security</p>
            </div>

            <div className="profile-wrapper">
                {/* User Info Card */}
                <div className="user-info-card">
                    <div className="user-avatar">
                        <div className="avatar-circle">
                            {user.first_name ? user.first_name.charAt(0).toUpperCase() : user.username.charAt(0).toUpperCase()}
                        </div>
                        <h3 className="user-name">
                            {user.first_name && user.last_name 
                                ? `${user.first_name} ${user.last_name}` 
                                : user.username}
                        </h3>
                        <p className="user-email">{user.email}</p>
                    </div>
                    
                    <div className="user-stats">
                        <div className="stat-item">
                            <span className="stat-number">0</span>
                            <span className="stat-label">Orders</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">0</span>
                            <span className="stat-label">Wishlist</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">0</span>
                            <span className="stat-label">Reviews</span>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="profile-content">
                    {/* Tabs */}
                    <div className="profile-tabs">
                        <button 
                            className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
                            onClick={() => setActiveTab('profile')}
                        >
                            <i className="tab-icon">👤</i>
                            Personal Info
                        </button>
                        <button 
                            className={`tab-btn ${activeTab === 'password' ? 'active' : ''}`}
                            onClick={() => setActiveTab('password')}
                        >
                            <i className="tab-icon">🔒</i>
                            Password & Security
                        </button>
                    </div>

                    {/* Messages */}
                    {message && (
                        <div className="success-message">
                            <i className="success-icon">✓</i>
                            {message}
                        </div>
                    )}
                    
                    {error && (
                        <div className="error-message">
                            <i className="error-icon">!</i>
                            {error}
                        </div>
                    )}

                    {/* Profile Form */}
                    {activeTab === 'profile' && (
                        <div className="form-card">
                            <h2 className="form-title">Personal Information</h2>
                            <form onSubmit={handleProfileSubmit}>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label className="form-label">
                                            First Name
                                            <input
                                                type="text"
                                                name="first_name"
                                                value={formData.first_name}
                                                onChange={handleProfileChange}
                                                className="form-input"
                                                placeholder="Enter your first name"
                                            />
                                        </label>
                                    </div>
                                    
                                    <div className="form-group">
                                        <label className="form-label">
                                            Last Name
                                            <input
                                                type="text"
                                                name="last_name"
                                                value={formData.last_name}
                                                onChange={handleProfileChange}
                                                className="form-input"
                                                placeholder="Enter your last name"
                                            />
                                        </label>
                                    </div>
                                    
                                    <div className="form-group full-width">
                                        <label className="form-label">
                                            Email Address
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleProfileChange}
                                                className="form-input"
                                                placeholder="your.email@example.com"
                                            />
                                        </label>
                                    </div>
                                    
                                    <div className="form-group full-width">
                                        <label className="form-label">
                                            Phone Number
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleProfileChange}
                                                className="form-input"
                                                placeholder="+1 (234) 567-8900"
                                            />
                                        </label>
                                    </div>
                                    
                                    <div className="form-group full-width">
                                        <label className="form-label">
                                            Address
                                            <input
                                                type="text"
                                                name="address"
                                                value={formData.address}
                                                onChange={handleProfileChange}
                                                className="form-input"
                                                placeholder="123 Main Street"
                                            />
                                        </label>
                                    </div>
                                    
                                    <div className="form-group">
                                        <label className="form-label">
                                            City
                                            <input
                                                type="text"
                                                name="city"
                                                value={formData.city}
                                                onChange={handleProfileChange}
                                                className="form-input"
                                                placeholder="City"
                                            />
                                        </label>
                                    </div>
                                    
                                    <div className="form-group">
                                        <label className="form-label">
                                            State
                                            <input
                                                type="text"
                                                name="state"
                                                value={formData.state}
                                                onChange={handleProfileChange}
                                                className="form-input"
                                                placeholder="State"
                                            />
                                        </label>
                                    </div>
                                    
                                    <div className="form-group">
                                        <label className="form-label">
                                            Country
                                            <input
                                                type="text"
                                                name="country"
                                                value={formData.country}
                                                onChange={handleProfileChange}
                                                className="form-input"
                                                placeholder="Country"
                                            />
                                        </label>
                                    </div>
                                    
                                    <div className="form-group">
                                        <label className="form-label">
                                            Postal Code
                                            <input
                                                type="text"
                                                name="postal_code"
                                                value={formData.postal_code}
                                                onChange={handleProfileChange}
                                                className="form-input"
                                                placeholder="12345"
                                            />
                                        </label>
                                    </div>
                                </div>
                                
                                <div className="form-actions">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="btn-primary"
                                    >
                                        {loading ? (
                                            <>
                                                <span className="spinner"></span>
                                                Saving...
                                            </>
                                        ) : 'Save Changes'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Password Form */}
                    {activeTab === 'password' && (
                        <div className="form-card">
                            <h2 className="form-title">Change Password</h2>
                            <form onSubmit={handlePasswordSubmit}>
                                <div className="form-group full-width">
                                    <label className="form-label">
                                        Current Password
                                        <input
                                            type="password"
                                            name="current_password"
                                            value={passwordData.current_password}
                                            onChange={handlePasswordChange}
                                            className="form-input"
                                            placeholder="Enter current password"
                                            required
                                        />
                                    </label>
                                </div>
                                
                                <div className="form-group full-width">
                                    <label className="form-label">
                                        New Password
                                        <input
                                            type="password"
                                            name="new_password"
                                            value={passwordData.new_password}
                                            onChange={handlePasswordChange}
                                            className="form-input"
                                            placeholder="Enter new password"
                                            required
                                        />
                                    </label>
                                </div>
                                
                                <div className="form-group full-width">
                                    <label className="form-label">
                                        Confirm New Password
                                        <input
                                            type="password"
                                            name="confirm_password"
                                            value={passwordData.confirm_password}
                                            onChange={handlePasswordChange}
                                            className="form-input"
                                            placeholder="Confirm new password"
                                            required
                                        />
                                    </label>
                                </div>
                                
                                <div className="password-requirements">
                                    <p className="requirements-title">Password requirements:</p>
                                    <ul className="requirements-list">
                                        <li>Minimum 8 characters</li>
                                        <li>At least one uppercase letter</li>
                                        <li>At least one number</li>
                                        <li>At least one special character</li>
                                    </ul>
                                </div>
                                
                                <div className="form-actions">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="btn-primary"
                                    >
                                        {loading ? (
                                            <>
                                                <span className="spinner"></span>
                                                Updating...
                                            </>
                                        ) : 'Update Password'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;