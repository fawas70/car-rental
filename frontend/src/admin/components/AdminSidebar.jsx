
import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHome, 
  faCar, 
  faUsers, 
  faMoneyBillWave, 
  faUser, 
  faSignOutAlt, 
  faChevronRight,
  faCalendarCheck
} from '@fortawesome/free-solid-svg-icons';
import { useNavigate, useLocation } from 'react-router-dom';

const AdminSidebar = ({ 
  userInfo = { name: 'Admin User', role: 'Administrator' }
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeItem, setActiveItem] = useState('');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: faHome, path: '/admin-dashboard' },
    { id: 'cars', label: 'Cars', icon: faCar, path: '/admin-cars' },
    { id: 'customers', label: 'Customers', icon: faUsers, path: '/admin-customers' },
    { id: 'bookings', label: 'Bookings', icon: faCalendarCheck, path: '/admin-bookings' },
    { id: 'payment', label: 'Payment History', icon: faMoneyBillWave, path: '/admin-payment' }
  ];

  useEffect(() => {
    const currentItem = menuItems.find(item => item.path === location.pathname);
    if (currentItem) {
      setActiveItem(currentItem.id);
    } else {
      setActiveItem('');
    }
  }, [location.pathname]);

  const handleNavigation = (itemId) => {
    const selectedItem = menuItems.find(item => item.id === itemId);
    if (selectedItem) {
      setActiveItem(itemId);
      navigate(selectedItem.path);
    }
  };

  const handleLogout = () => {
    console.log("Logging out...");
    navigate('/login');
  };

  return (
    
    <div className="flex flex-col bg-gray-900 text-white w-64 shadow-2xl min-h-screen">
      {/* User Profile */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center">
            <FontAwesomeIcon icon={faUser} size="lg" className="text-gray-300" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-white">{userInfo.name}</h3>
            <p className="text-gray-400 text-sm">{userInfo.role}</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const isActive = activeItem === item.id;
            return (
              <div key={item.id} className="relative">
                <label
                  htmlFor={item.id}
                  className={`
                    flex items-center p-3 rounded-lg cursor-pointer transition-all duration-300 group
                    ${isActive 
                      ? 'bg-blue-600 text-white shadow-lg' 
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                    }
                  `}
                  onClick={() => handleNavigation(item.id)}
                >
                  <FontAwesomeIcon 
                    icon={item.icon} 
                    className={`mr-3 transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'
                    }`} 
                  />
                  <span className="font-medium flex-1">{item.label}</span>
                  {isActive && (
                    <FontAwesomeIcon icon={faChevronRight} className="text-white" />
                  )}
                </label>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={handleLogout}
          className="flex items-center w-full p-3 text-gray-300 hover:text-white hover:bg-red-600 rounded-lg transition-all duration-300 group"
        >
          <FontAwesomeIcon 
            icon={faSignOutAlt} 
            className="mr-3 text-gray-400 group-hover:text-white transition-colors duration-300" 
          />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
    
  );
};

export default AdminSidebar;

