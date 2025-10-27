import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faCar,
  faShoppingCart,
  faUsers,
  faClock,
  faArrowUp,
  faBell,
  faSearch,
  faEye,
  faPhone,
  faMapMarkerAlt,
  faUser,
  faPlus,
  faBars
} from '@fortawesome/free-solid-svg-icons'
import AdminSidebar from '../components/AdminSidebar'
import { useNavigate } from 'react-router-dom'

const AdminDashboard = () => {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const statsData = [
    {
      icon: faCar,
      title: 'Total Cars',
      value: '120',
      change: '+12%',
      color: 'blue',
      bgGradient: 'from-blue-50 to-blue-100'
    },
    {
      icon: faShoppingCart,
      title: 'Active Bookings',
      value: '75',
      change: '+8%',
      color: 'green',
      bgGradient: 'from-green-50 to-green-100'
    },
    {
      icon: faUsers,
      title: 'Total Customers',
      value: '58',
      change: '+15%',
      color: 'purple',
      bgGradient: 'from-purple-50 to-purple-100'
    }
  ]

  const recentBookings = [
    {
      id: '#1023',
      car: 'Toyota Camry',
      customer: 'John Doe',
      status: 'Active',
      location: 'Downtown',
      phone: '+1 234 567 8900',
      color: 'blue'
    },
    {
      id: '#1022',
      car: 'Honda CR-V',
      customer: 'Jane Smith',
      status: 'Completed',
      location: 'Airport',
      phone: '+1 234 567 8901',
      color: 'green'
    },
    {
      id: '#1021',
      car: 'BMW X5',
      customer: 'Mike Johnson',
      status: 'Pending',
      location: 'City Center',
      phone: '+1 234 567 8902',
      color: 'purple'
    }
  ]

  const getStatusBadge = (status) => {
    const statusColors = {
      Active: 'bg-green-100 text-green-800 border-green-200',
      Completed: 'bg-blue-100 text-blue-800 border-blue-200',
      Pending: 'bg-yellow-100 text-yellow-800 border-yellow-200'
    }
    return statusColors[status] || 'bg-gray-100 text-gray-800 border-gray-200'
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Sidebar for desktop */}
      <aside className="hidden md:block w-64 h-full bg-white shadow-xl">
        <AdminSidebar />
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="w-64 bg-white shadow-xl">
            <AdminSidebar />
          </div>
          <div
            className="flex-1 bg-black bg-opacity-50"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Top Navigation Bar */}
        <div className="bg-white shadow-sm border-b border-gray-200 px-4 md:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Mobile menu button */}
            <button
              className="md:hidden text-gray-600"
              onClick={() => setSidebarOpen(true)}
            >
              <FontAwesomeIcon icon={faBars} size="lg" />
            </button>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center">
              <FontAwesomeIcon icon={faCar} className="text-blue-600 mr-2" />
              Admin Dashboard
            </h1>
          </div>

          <div className="flex items-center space-x-3 md:space-x-4">
            {/* Search Bar */}
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="Search bookings, cars..."
                className="pl-10 pr-4 py-2 w-48 md:w-64 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
              <FontAwesomeIcon
                icon={faSearch}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              />
            </div>

            {/* Notifications */}
            <button className="relative p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200">
              <FontAwesomeIcon icon={faBell} size="lg" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                3
              </span>
            </button>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="flex-1 p-4 md:p-8">
          {/* Stats Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {statsData.map((stat, index) => (
              <div
                key={index}
                className={`bg-gradient-to-r ${stat.bgGradient} p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-gray-100`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <FontAwesomeIcon
                      icon={stat.icon}
                      className={`text-${stat.color}-600 text-2xl`}
                    />
                  </div>
                  <div className="flex items-center text-sm font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                    <FontAwesomeIcon icon={faArrowUp} className="mr-1 text-xs" />
                    {stat.change}
                  </div>
                </div>
                <h2 className="text-sm font-medium text-gray-600 mb-1">
                  {stat.title}
                </h2>
                <p className={`text-3xl font-bold text-${stat.color}-700`}>
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Bookings */}
            <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg md:text-xl font-semibold text-gray-800 flex items-center">
                  <FontAwesomeIcon icon={faClock} className="text-gray-600 mr-3" />
                  Recent Bookings
                </h2>
                <button
                  onClick={() => navigate('/admin-bookings')}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center transition-colors duration-200"
                >
                  <FontAwesomeIcon icon={faEye} className="mr-1" />
                  View All
                </button>
              </div>

              <div className="space-y-4">
                {recentBookings.map((booking, index) => (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row sm:items-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-200 border border-gray-100"
                  >
                    <div
                      className={`w-12 h-12 bg-${booking.color}-100 rounded-lg flex items-center justify-center mr-0 sm:mr-4 mb-2 sm:mb-0`}
                    >
                      <FontAwesomeIcon
                        icon={faCar}
                        className={`text-${booking.color}-600`}
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                        <h4 className="font-semibold text-gray-800">
                          {booking.id} - {booking.car}
                        </h4>
                        <span
                          className={`px-3 py-1 mt-2 sm:mt-0 rounded-full text-xs font-medium border self-start sm:self-auto ${getStatusBadge(
                            booking.status
                          )}`}
                        >
                          {booking.status}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center text-sm text-gray-600 gap-4">
                        <span className="flex items-center">
                          <FontAwesomeIcon icon={faUser} className="mr-1" />
                          {booking.customer}
                        </span>
                        <span className="flex items-center">
                          <FontAwesomeIcon icon={faMapMarkerAlt} className="mr-1" />
                          {booking.location}
                        </span>
                        <span className="flex items-center">
                          <FontAwesomeIcon icon={faPhone} className="mr-1" />
                          {booking.phone}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <FontAwesomeIcon icon={faPlus} className="mr-2 text-blue-600" />
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <button
                    onClick={() => navigate('/admin-cars/add')}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white p-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center shadow-sm hover:shadow-md"
                  >
                    <FontAwesomeIcon icon={faCar} className="mr-2" />
                    Add New Car
                  </button>
                  <button
                    onClick={() => navigate('/admin-customers/new')}
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white p-3 rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-200 flex items-center justify-center shadow-sm hover:shadow-md"
                  >
                    <FontAwesomeIcon icon={faUsers} className="mr-2" />
                    Add Customer
                  </button>
                  <button
                    onClick={() => navigate('/admin-bookings')}
                    className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white p-3 rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all duration-200 flex items-center justify-center shadow-sm hover:shadow-md"
                  >
                    <FontAwesomeIcon icon={faShoppingCart} className="mr-2" />
                    New Booking
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminDashboard
