import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faUser,
  faPlus,
  faSearch,
  faPen,
  faTrash,
  faBars,
} from '@fortawesome/free-solid-svg-icons'
import AdminSidebar from '../components/AdminSidebar'

const AdminCustomersList = () => {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Mock customer data
  const customers = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+91 9876543210',
      status: 'Active',
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+91 9876543211',
      status: 'Active',
    },
    {
      id: 3,
      name: 'Robert Johnson',
      email: 'robert@example.com',
      phone: '+91 9876543212',
      status: 'Inactive',
    },
  ]

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Sidebar for desktop */}
      <aside className="hidden md:block w-64 h-full bg-white shadow-xl">
        <AdminSidebar />
      </aside>

      {/* Sidebar for mobile */}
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

      {/* Main content */}
      <main className="flex-1 w-full">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div className="flex items-center gap-3">
              {/* Mobile menu button */}
              <button
                className="md:hidden text-gray-600"
                onClick={() => setSidebarOpen(true)}
              >
                <FontAwesomeIcon icon={faBars} size="lg" />
              </button>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 flex items-center gap-2">
                <FontAwesomeIcon icon={faUser} className="text-blue-600" />
                Customers
              </h1>
            </div>

            <button
              onClick={() => navigate('/admin-customers/new')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm text-sm sm:text-base"
            >
              <FontAwesomeIcon icon={faPlus} className="h-4 w-4" />
              <span className="hidden sm:inline">Add New Customer</span>
            </button>
          </div>

          {/* Search */}
          <div className="mb-6">
            <div className="relative max-w-md w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FontAwesomeIcon
                  icon={faSearch}
                  className="h-5 w-5 text-gray-400"
                />
              </div>
              <input
                type="text"
                placeholder="Search customers..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm sm:text-base"
              />
            </div>
          </div>

          {/* Customer Table */}
          <div className="bg-white shadow-md rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 text-sm sm:text-base">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 sm:px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider text-xs sm:text-sm">
                      Name
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider text-xs sm:text-sm">
                      Email
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider text-xs sm:text-sm">
                      Phone
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider text-xs sm:text-sm">
                      Status
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-right font-medium text-gray-500 uppercase tracking-wider text-xs sm:text-sm">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {customers.map((customer) => (
                    <tr
                      key={customer.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                        {customer.name}
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-gray-600">
                        {customer.email}
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-gray-600">
                        {customer.phone}
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            customer.status === 'Active'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {customer.status}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex justify-end gap-3">
                          <button
                            onClick={() =>
                              navigate(`/admin-customers/edit/${customer.id}`)
                            }
                            className="text-blue-600 hover:text-blue-800 transition-colors"
                          >
                            <FontAwesomeIcon icon={faPen} className="h-4 w-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-800 transition-colors">
                            <FontAwesomeIcon
                              icon={faTrash}
                              className="h-4 w-4"
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminCustomersList
