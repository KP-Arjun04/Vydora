import { useAuth } from './contextapi/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import NotificationsIcon from '@mui/icons-material/Notifications';
import MenuIcon from '@mui/icons-material/Menu';

const NavBar = ({ setSideNavbarFunc, sideNavbar }) => {
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="navbar">
      <div className="navbar-left">
        <div className="navbarHamberger" onClick={() => setSideNavbarFunc(!sideNavbar)}>
          <MenuIcon sx={{ color: 'white' }} />
        </div>
        <Link to="/" className="navbar_youtubeImg">Vistro</Link>
      </div>

      {/* ✅ Search bar removed completely */}

      <div className="navbar-right">
        <NotificationsIcon className="notification-icon" />
        {isLoggedIn ? (
          <button onClick={handleLogout} className="signin-button">Logout</button>
        ) : (
          <Link to="/signin" className="signin-button">Sign In</Link>
        )}
      </div>
    </div>
  );
};

export default NavBar;
