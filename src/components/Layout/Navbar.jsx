import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const { currentUser, userProfile, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error('Failed to logout:', error);
        }
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-brand" onClick={() => navigate('/dashboard')}>
                    <span className="logo-icon">🔄</span>
                    <span className="logo-text">LegacyLoop</span>
                </div>

                {currentUser && (
                    <div className="navbar-menu">
                        <div className="navbar-user">
                            <span className="user-name">{userProfile?.name || 'User'}</span>
                            <span className="karma-badge">⭐ {userProfile?.karmaPoints || 0} Karma</span>
                        </div>
                        <button onClick={handleLogout} className="btn btn-secondary">
                            Logout
                        </button>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
