import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faUser,
  faEnvelope,
  faPhone,
  faToggleOn,
  faFloppyDisk,
  faArrowLeft,
  faBars,
} from '@fortawesome/free-solid-svg-icons'
import AdminSidebar from '../components/AdminSidebar'

const AdminCustomerForm = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = Boolean(id)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    status: 'Active',
  })

  // Load existing customer if editing
  useEffect(() => {
    if (isEdit) {
      setFormData({
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+91 9876543210',
        status: 'Active',
      })
    }
  }, [isEdit])

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Customer Saved:', formData)
    navigate('/admin-customers')
  }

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
        <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 py-6">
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
                {isEdit ? 'Edit Customer' : 'Add New Customer'}
              </h1>
            </div>

            <button
              onClick={() => navigate('/admin-customers')}
              className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm text-sm sm:text-base"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="h-4 w-4" />
              <span className="hidden sm:inline">Back to List</span>
            </button>
          </div>

          {/* Form */}
          <div className="bg-white shadow-md rounded-xl overflow-hidden">
            <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
              <h2 className="text-lg font-medium text-gray-800">
                {isEdit ? 'Customer Information' : 'New Customer Details'}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faUser}
                      className="h-4 w-4 text-gray-500"
                    />
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faEnvelope}
                      className="h-4 w-4 text-gray-500"
                    />
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faPhone}
                      className="h-4 w-4 text-gray-500"
                    />
                    Phone
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                    required
                  />
                </div>

                {/* Status */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faToggleOn}
                      className="h-4 w-4 text-gray-500"
                    />
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors bg-white"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row justify-end gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/admin-customers')}
                  className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm sm:text-base"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 sm:px-6 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm text-sm sm:text-base"
                >
                  <FontAwesomeIcon icon={faFloppyDisk} className="h-4 w-4" />
                  <span className="hidden sm:inline">
                    {isEdit ? 'Update Customer' : 'Save Customer'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminCustomerForm
