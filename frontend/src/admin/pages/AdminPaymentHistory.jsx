import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faCreditCard,
  faCalendarAlt,
  faDollarSign,
  faCheckCircle,
  faTimesCircle,
  faHourglassHalf,
  faBars,
} from '@fortawesome/free-solid-svg-icons'
import AdminSidebar from '../components/AdminSidebar'

const AdminPaymentHistory = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [payments] = useState([
    { id: 1, customer: 'John Doe', amount: 250, date: '2025-09-10', status: 'Completed' },
    { id: 2, customer: 'Jane Smith', amount: 120, date: '2025-09-12', status: 'Pending' },
    { id: 3, customer: 'Michael Johnson', amount: 500, date: '2025-09-15', status: 'Failed' },
  ])

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return <span className="flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-green-100 text-green-700"><FontAwesomeIcon icon={faCheckCircle} /> Completed</span>
      case 'Pending':
        return <span className="flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-700"><FontAwesomeIcon icon={faHourglassHalf} /> Pending</span>
      case 'Failed':
        return <span className="flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-red-100 text-red-700"><FontAwesomeIcon icon={faTimesCircle} /> Failed</span>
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
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <button className="md:hidden text-gray-600" onClick={() => setSidebarOpen(true)}>
                <FontAwesomeIcon icon={faBars} size="lg" />
              </button>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-2">
                <FontAwesomeIcon icon={faCreditCard} className="text-blue-600" />
                Payment History
              </h1>
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden sm:block overflow-x-auto bg-white shadow-md rounded-xl">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-blue-50">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Customer</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700"><FontAwesomeIcon icon={faDollarSign} className="mr-1" /> Amount</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700"><FontAwesomeIcon icon={faCalendarAlt} className="mr-1" /> Date</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {payments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{payment.customer}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">${payment.amount}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{payment.date}</td>
                    <td className="px-6 py-4">{getStatusBadge(payment.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="grid gap-4 sm:hidden">
            {payments.map((payment) => (
              <div key={payment.id} className="bg-white shadow-lg rounded-xl p-4 space-y-2 hover:shadow-2xl transition-shadow">
                <div className="flex justify-between items-center">
                  <h2 className="font-semibold text-gray-800">{payment.customer}</h2>
                  {getStatusBadge(payment.status)}
                </div>
                <p className="text-sm text-gray-600 flex items-center gap-2"><FontAwesomeIcon icon={faDollarSign} /> ${payment.amount}</p>
                <p className="text-sm text-gray-600 flex items-center gap-2"><FontAwesomeIcon icon={faCalendarAlt} /> {payment.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminPaymentHistory
