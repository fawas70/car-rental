import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faCar,
  faCalendarAlt,
  faUser,
  faDollarSign,
  faCheckCircle,
  faTimesCircle,
  faHourglassHalf,
  faBars,
} from '@fortawesome/free-solid-svg-icons'
import AdminSidebar from '../components/AdminSidebar'

const AdminBookingsList = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [bookings] = useState([
    { id: 1, customer: 'John Doe', car: 'Toyota Camry', date: '2025-09-20', amount: 250, status: 'Confirmed' },
    { id: 2, customer: 'Jane Smith', car: 'Honda CR-V', date: '2025-09-22', amount: 320, status: 'Pending' },
    { id: 3, customer: 'Robert Johnson', car: 'BMW X5', date: '2025-09-25', amount: 550, status: 'Canceled' },
  ])

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Confirmed':
        return <span className="flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-green-100 text-green-700"><FontAwesomeIcon icon={faCheckCircle} /> Confirmed</span>
      case 'Pending':
        return <span className="flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-700"><FontAwesomeIcon icon={faHourglassHalf} /> Pending</span>
      case 'Canceled':
        return <span className="flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-red-100 text-red-700"><FontAwesomeIcon icon={faTimesCircle} /> Canceled</span>
      default:
        return null
    }
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Sidebar */}
      <aside className={`fixed md:static z-50 h-full bg-white shadow-xl transition-transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 w-64`}>
        <AdminSidebar />
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && <div className="fixed inset-0 bg-black bg-opacity-50 md:hidden" onClick={() => setSidebarOpen(false)}></div>}

      {/* Main Content */}
      <div className="flex-1 min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <button className="md:hidden text-gray-600" onClick={() => setSidebarOpen(true)}>
                <FontAwesomeIcon icon={faBars} size="lg" />
              </button>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-2">
                <FontAwesomeIcon icon={faCar} className="text-blue-600" />
                Booking Management
              </h1>
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden sm:block overflow-x-auto bg-white shadow-md rounded-xl">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-blue-50">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Customer</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Car</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Amount</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{booking.customer}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{booking.car}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{booking.date}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">${booking.amount}</td>
                    <td className="px-6 py-4">{getStatusBadge(booking.status)}</td>
                    <td className="px-6 py-4 flex gap-2">
                      <button className="text-blue-600 hover:text-blue-800 text-sm">View</button>
                      <button className="text-yellow-600 hover:text-yellow-800 text-sm">Edit</button>
                      <button className="text-red-600 hover:text-red-800 text-sm">Cancel</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="grid gap-4 sm:hidden">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white shadow-lg rounded-xl p-4 space-y-2 hover:shadow-2xl transition-shadow">
                <div className="flex justify-between items-center">
                  <h2 className="font-semibold text-gray-800 flex items-center gap-2">
                    <FontAwesomeIcon icon={faUser} className="text-blue-600" />
                    {booking.customer}
                  </h2>
                  {getStatusBadge(booking.status)}
                </div>
                <p className="text-sm text-gray-600 flex items-center gap-2"><FontAwesomeIcon icon={faCar} /> {booking.car}</p>
                <p className="text-sm text-gray-600 flex items-center gap-2"><FontAwesomeIcon icon={faCalendarAlt} /> {booking.date}</p>
                <p className="text-sm text-gray-600 flex items-center gap-2"><FontAwesomeIcon icon={faDollarSign} /> ${booking.amount}</p>
                <div className="flex gap-4 pt-2 border-t text-sm">
                  <button className="text-blue-600 hover:text-blue-800">View</button>
                  <button className="text-yellow-600 hover:text-yellow-800">Edit</button>
                  <button className="text-red-600 hover:text-red-800">Cancel</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminBookingsList
