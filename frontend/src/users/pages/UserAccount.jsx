import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faUser,
  faCar,
  faKey,
  faSignOutAlt,
} from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../../components/Footer'

const UserAccount = () => {
  const [activeTab, setActiveTab] = useState('profile')

  // Mock data
  const user = {
    name: ' Fawas',
    email: 'fawas@gmail.com',
    phone: '9876789564',
    address: '123 street , ddds, sdfsfsd',
  }
  const bookings = [
    {
      id: 'B12345',
      car: 'Toyota Camry',
      status: 'Active',
      startDate: '2025-10-15',
      endDate: '2025-10-20',
      price: 295,
      image:
        'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1000&q=80',
    },
    
  ]

  return (
    <>
    <Header/>
   
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Account</h1>
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-1/4">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6 bg-blue-600 text-white">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
                  <FontAwesomeIcon icon={faUser} size="lg" />
                </div>
                <div>
                  <h2 className="font-semibold text-xl">{user.name}</h2>
                  <p className="text-blue-100">{user.email}</p>
                </div>
              </div>
            </div>
            <nav className="p-4">
              <button
                onClick={() => setActiveTab('profile')}
                className={`flex items-center w-full px-4 py-3 rounded-lg mb-2 ${
                  activeTab === 'profile'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <FontAwesomeIcon icon={faUser} className="mr-3" />
                <span>Profile</span>
              </button>
              <button
                onClick={() => setActiveTab('bookings')}
                className={`flex items-center w-full px-4 py-3 rounded-lg mb-2 ${
                  activeTab === 'bookings'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <FontAwesomeIcon icon={faCar} className="mr-3" />
                <span>My Bookings</span>
              </button>
              <button
                onClick={() => setActiveTab('password')}
                className={`flex items-center w-full px-4 py-3 rounded-lg mb-2 ${
                  activeTab === 'password'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <FontAwesomeIcon icon={faKey} className="mr-3" />
                <span>Change Password</span>
              </button>
              <button className="flex items-center w-full px-4 py-3 rounded-lg text-red-600 hover:bg-red-50">
                <FontAwesomeIcon icon={faSignOutAlt} className="mr-3" />
                <span><Link to={'/login'}>Sign Out</Link></span>
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:w-3/4">
          <div className="bg-white rounded-lg shadow-md p-6">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div>
                <h2 className="text-xl font-semibold mb-6">
                  Personal Information
                </h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        className="block text-gray-700 font-medium mb-2"
                        htmlFor="name"
                      >
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                        defaultValue={user.name}
                      />
                    </div>
                    <div>
                      <label
                        className="block text-gray-700 font-medium mb-2"
                        htmlFor="email"
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                        defaultValue={user.email}
                      />
                    </div>
                    <div>
                      <label
                        className="block text-gray-700 font-medium mb-2"
                        htmlFor="phone"
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                        defaultValue={user.phone}
                      />
                    </div>
                    <div>
                      <label
                        className="block text-gray-700 font-medium mb-2"
                        htmlFor="address"
                      >
                        Address
                      </label>
                      <input
                        type="text"
                        id="address"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                        defaultValue={user.address}
                      />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                    >
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Bookings Tab */}
            {activeTab === 'bookings' && (
              <div>
                <h2 className="text-xl font-semibold mb-6">My Bookings</h2>
                {bookings.length > 0 ? (
                  <div className="space-y-6">
                    {bookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="border rounded-lg overflow-hidden"
                      >
                        <div className="p-4 bg-gray-50 border-b flex justify-between items-center">
                          <div>
                            <span className="font-semibold">
                              Booking #{booking.id}
                            </span>
                            <span
                              className={`ml-4 px-2 py-1 text-xs rounded-full ${
                                booking.status === 'Active'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-gray-100 text-gray-800'
                              }`}
                            >
                              {booking.status}
                            </span>
                          </div>
                          <button className="text-blue-600 hover:underline text-sm">
                            View Details
                          </button>
                        </div>
                        <div className="p-4 flex flex-col md:flex-row">
                          <div className="md:w-1/4 mb-4 md:mb-0">
                            <img
                              src={booking.image}
                              alt={booking.car}
                              className="w-full h-32 object-cover rounded-md"
                            />
                          </div>
                          <div className="md:w-3/4 md:pl-6">
                            <h3 className="text-lg font-semibold mb-2">
                              {booking.car}
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                              <div>
                                <p className="text-sm text-gray-500">
                                  Pickup Date
                                </p>
                                <p>{booking.startDate}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">
                                  Return Date
                                </p>
                                <p>{booking.endDate}</p>
                              </div>
                              <div className="md:col-span-2">
                                <p className="text-sm text-gray-500">
                                  Total Price
                                </p>
                                <p className="font-semibold">
                                  ${booking.price}
                                </p>
                              </div>
                            </div>
                            {booking.status === 'Active' && (
                              <button className="px-4 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-50 transition-colors text-sm">
                                Cancel Booking
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <FontAwesomeIcon
                      icon={faCar}
                      size="2x"
                      className="mx-auto text-gray-300 mb-4"
                    />
                    <h3 className="text-lg font-semibold mb-2">
                      No bookings yet
                    </h3>
                    <p className="text-gray-600 mb-6">
                      You haven't made any car bookings yet.
                    </p>
                    <a
                      href="/cars"
                      className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                    >
                      Browse Cars
                    </a>
                  </div>
                )}
              </div>
            )}

            {/* Password Tab */}
            {activeTab === 'password' && (
              <div>
                <h2 className="text-xl font-semibold mb-6">Change Password</h2>
                <form className="space-y-6">
                  <div>
                    <label
                      className="block text-gray-700 font-medium mb-2"
                      htmlFor="currentPassword"
                    >
                      Current Password
                    </label>
                    <input
                      type="password"
                      id="currentPassword"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                      placeholder="Enter your current password"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-gray-700 font-medium mb-2"
                      htmlFor="newPassword"
                    >
                      New Password
                    </label>
                    <input
                      type="password"
                      id="newPassword"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                      placeholder="Enter your new password"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-gray-700 font-medium mb-2"
                      htmlFor="confirmPassword"
                    >
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      id="confirmPassword"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                      placeholder="Confirm your new password"
                    />
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                    >
                      Update Password
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
    <Footer/>
     </>
  )
}

export default UserAccount
