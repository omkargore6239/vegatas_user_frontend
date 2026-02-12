// components/common/Navbar.jsx - WITH LOGO IMAGE
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { STORAGE_KEYS } from '../../utils/constants';
import { 
  UserIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
  ClipboardDocumentListIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const Navbar = () => {
  const { user: contextUser, isAuthenticated, logout, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Navigation items
  const navigation = [
    // { name: 'Home', href: '/' },
    // { name: 'About Us', href: '/about-us' },
    // { name: 'FAQ', href: '/faq' },
    // { name: 'Contact Us', href: '/contact-us' },
  ];

  // Load user from storage
  // Add this console.log in your useEffect to debug
useEffect(() => {
  const loadUserFromStorage = () => {
    try {
      const storedUser = localStorage.getItem(STORAGE_KEYS.USER);
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        console.log('Loaded user:', parsedUser); // Debug line
        setCurrentUser(parsedUser);
      }
    } catch (error) {
      console.error('Error loading user from localStorage:', error);
    }
  };
  loadUserFromStorage();
}, [contextUser, isAuthenticated]);


  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    try {
      await logout();
      setIsMenuOpen(false);
      setCurrentUser(null);
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
      setCurrentUser(null);
      navigate('/');
    }
  };

  const getUserDisplayName = () => {
  const user = currentUser || contextUser;
  if (!user) return 'Guest';
  
  // Handle nested data structure
  const userData = user.data || user;
  
  if (userData.name && userData.name.trim() && userData.name !== 'User') {
    return userData.name.trim();
  }
  if (userData.phoneNumber) {
    return userData.phoneNumber;
  }
  if (userData.email) {
    return userData.email.split('@')[0];
  }
  return 'User';
};


  const getUserInitials = () => {
  const user = currentUser || contextUser;
  const displayName = getUserDisplayName();
  
  if (displayName === 'Guest' || displayName === 'User') return 'U';
  
  const words = displayName.split(' ').filter(w => w.length > 0);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  
  return displayName.substring(0, 2).toUpperCase();
};


  const getUserProfileImage = () => {
  const user = currentUser || contextUser;
  const userData = user?.data || user;
  return userData?.profile ||  null;
};


  const user = currentUser || contextUser;
  const profileImage = getUserProfileImage();

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo - UPDATED WITH IMAGE */}
          <Link to="/" className="flex items-center group">
  <h1
    className="text-2xl font-extrabold bg-gradient-to-r from-red-500 via-red-600 to-red-700 bg-clip-text text-transparent 
               transition-transform duration-200 group-hover:scale-105"
  >
    VEGATAS
  </h1>
</Link>


          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center ${
                  location.pathname === item.href
                    ? 'bg-indigo-600 text-white shadow-md scale-105'
                    : 'text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 hover:scale-105'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop Right Side */}
          <div className="hidden md:flex items-center space-x-3">
            {loading ? (
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                <span className="text-sm text-gray-600">Loading...</span>
              </div>
            ) : isAuthenticated && user ? (
              <>
                {/* Profile */}
                <Link
  to="/profile"
  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
    location.pathname === '/profile'
      ? 'bg-indigo-600 text-white shadow-md'
      : 'text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 border border-gray-200 hover:border-indigo-300'
  }`}
>
  <span className="font-medium truncate">
    {getUserDisplayName()}
  </span>
  <UserIcon className="h-4 w-4" />
</Link>

                {/* Booking History Button */}
                <Link
                  to="/rental/search/my-bookings"
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center ${
                    location.pathname === '/rental/search/my-bookings'
                      ? 'bg-blue-600 text-white shadow-md scale-105'
                      : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600 hover:scale-105 border border-blue-200'
                  }`}
                >
                  <ClockIcon className="h-5 w-5 mr-1.5" />
                  <span className="hidden xl:inline">Booking</span>
                </Link>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 hover:text-red-700 border border-red-200 hover:border-red-300 transition-all duration-200"
                >
                  <ArrowRightOnRectangleIcon className="h-5 w-5" />
                  <span className="hidden xl:inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-indigo-600 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 border border-gray-300 hover:border-indigo-300"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-5 py-2 rounded-lg text-sm font-medium shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105"
                >
                  Register as new customer
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-500 hover:text-gray-600 focus:outline-none p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  location.pathname === item.href
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-700 hover:bg-indigo-50 hover:text-indigo-600'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}

            {/* Service History (Mobile) */}
            {isAuthenticated && user && (
              <>
                <Link
                  to="/service-history"
                  className={`flex items-center px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    location.pathname === '/service-history'
                      ? 'bg-green-600 text-white'
                      : 'text-gray-700 hover:bg-green-50 hover:text-green-600 border border-green-200'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <ClipboardDocumentListIcon className="h-6 w-6 mr-3" />
                  Service History
                </Link>

                {/* Booking History (Mobile) */}
                <Link
                  to="/rental/search/my-bookings"
                  className={`flex items-center px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    location.pathname === '/rental/search/my-bookings'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600 border border-blue-200'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <ClockIcon className="h-6 w-6 mr-3" />
                  Booking History
                </Link>
              </>
            )}

            {/* User Section */}
            <div className="pt-4 border-t border-gray-200">
              {loading ? (
                <div className="px-4 py-3 flex items-center space-x-2">
                  <div className="w-6 h-6 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                  <span className="text-gray-600">Loading...</span>
                </div>
              ) : isAuthenticated && user ? (
                <div className="space-y-2">
                  <Link
  to="/profile"
  className={`flex items-center px-4 py-3 rounded-lg text-base font-medium transition-colors ${
    location.pathname === '/profile'
      ? 'bg-indigo-600 text-white'
      : 'text-gray-700 hover:bg-indigo-50 hover:text-indigo-600'
  }`}
  onClick={() => setIsMenuOpen(false)}
>
  <div className="flex-1">
    <p className="text-sm font-semibold">{getUserDisplayName()}</p>
    <p className="text-xs opacity-75">View Profile</p>
  </div>
  <UserIcon className="h-5 w-5" />
</Link>



                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full px-4 py-3 rounded-lg text-base font-medium text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <ArrowRightOnRectangleIcon className="h-5 w-5 mr-3" />
                    Logout
                  </button>
                </div>
              ) : (
                <div className="space-y-2 px-1">
                  <Link
                    to="/login"
                    className="block w-full px-4 py-3 rounded-lg text-base font-medium text-gray-700 hover:bg-gray-100 transition-colors text-center border border-gray-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="block w-full px-4 py-3 rounded-lg text-base font-medium bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 transition-all text-center shadow-md"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Register as new customer
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
