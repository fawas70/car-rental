import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowLeft,
  faMapMarkerAlt,
  faClock,
  faCalendarAlt,
  faCreditCard,
  faUser,
} from '@fortawesome/free-solid-svg-icons'

const cars = [
  {
    id: '1',
    name: 'Toyota Camry',
    type: 'Sedan',
    image:
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    price: 59,
  },
  {
    id: '2',
    name: 'Honda CR-V',
    type: 'SUV',
    image:
      'https://images.pexels.com/photos/6894421/pexels-photo-6894421.jpeg',
    price: 79,
  },
  {
    id: '3',
    name: 'Tesla Model 3',
    type: 'Electric',
    image:
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    price: 109,
  },
  {
    id: '4',
    name: 'Ford Mustang',
    type: 'Coupe',
    image:
      'https://images.unsplash.com/photo-1619767886558-efdc5e6f1d09?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    price: 129,
  },
  {
    id: '5',
    name: 'Mercedes-Benz E-Class',
    type: 'Luxury Sedan',
    image:
      'https://images.unsplash.com/photo-1605559424843-9f63c19e7814?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    price: 149,
  },
  {
    id: "6",
    name: "Hyundai Elantra",
    type: "Sedan",
    price: 49,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80',

  },

]

const Booking = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const car = cars.find((c) => c.id === id)
  const [formData, setFormData] = useState({
    pickupLocation: '',
    pickupDate: '',
    pickupTime: '',
    returnDate: '',
    returnTime: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCVC: '',
  })
  const [currentStep, setCurrentStep] = useState(1)

  if (!car) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Car not found</h2>
        <p className="mb-6">
          The car you're looking for doesn't exist or has been removed.
        </p>
        <Link
          to="/carlist"
          className="text-blue-600 font-medium flex items-center justify-center"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
          Back to all cars
        </Link>
      </div>
    )
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const calculateTotalDays = () => {
    if (!formData.pickupDate || !formData.returnDate) return 0
    const pickup = new Date(formData.pickupDate)
    const returnDate = new Date(formData.returnDate)
    const diffTime = Math.abs(returnDate - pickup)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays || 1
  }

  const totalDays = calculateTotalDays()
  const totalPrice = car.price * totalDays

  const handleNextStep = () => {
    setCurrentStep(currentStep + 1)
    window.scrollTo(0, 0)
  }

  const handlePrevStep = () => {
    setCurrentStep(currentStep - 1)
    window.scrollTo(0, 0)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Booking successful! Your confirmation will be sent to your email.')
    navigate('/')
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        to={`/cardetails/${id}`}
        className="flex items-center text-blue-600 font-medium mb-6"
      >
        <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
        Back to car details
      </Link>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-6">Book Your Car</h1>

          {/* Progress Steps */}
          <div className="flex mb-8">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex-1 text-center">
                <div
                  className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center ${currentStep >= step
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                    }`}
                >
                  {step}
                </div>
                <p className="mt-2 text-sm">
                  {step === 1
                    ? 'Rental Details'
                    : step === 2
                      ? 'Personal Info'
                      : 'Payment'}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Form */}
            <div className="md:w-2/3">
              <form onSubmit={handleSubmit}>
                {/* Step 1: Rental Details */}
                {currentStep === 1 && (
                  <div>
                    <h2 className="text-xl font-semibold mb-4">
                      Rental Details
                    </h2>

                    {/* Pickup Location */}
                    <div className="mb-4">
                      <label
                        htmlFor="pickupLocation"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        Pickup Location
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                          <FontAwesomeIcon
                            icon={faMapMarkerAlt}
                            className="text-gray-500"
                          />
                        </div>
                        <input
                          type="text"
                          id="pickupLocation"
                          name="pickupLocation"
                          value={formData.pickupLocation}
                          onChange={handleChange}
                          className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                          placeholder="Enter pickup location"
                          required
                        />
                      </div>
                    </div>

                    {/* Pickup & Return */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div>
                        <label
                          htmlFor="pickupDate"
                          className="block text-gray-700 font-medium mb-2"
                        >
                          Pickup Date
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <FontAwesomeIcon
                              icon={faCalendarAlt}
                              className="text-gray-500"
                            />
                          </div>
                          <input
                            type="date"
                            id="pickupDate"
                            name="pickupDate"
                            value={formData.pickupDate}
                            onChange={handleChange}
                            className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="pickupTime"
                          className="block text-gray-700 font-medium mb-2"
                        >
                          Pickup Time
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <FontAwesomeIcon
                              icon={faClock}
                              className="text-gray-500"
                            />
                          </div>
                          <input
                            type="time"
                            id="pickupTime"
                            name="pickupTime"
                            value={formData.pickupTime}
                            onChange={handleChange}
                            className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="returnDate"
                          className="block text-gray-700 font-medium mb-2"
                        >
                          Return Date
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <FontAwesomeIcon
                              icon={faCalendarAlt}
                              className="text-gray-500"
                            />
                          </div>
                          <input
                            type="date"
                            id="returnDate"
                            name="returnDate"
                            value={formData.returnDate}
                            onChange={handleChange}
                            className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="returnTime"
                          className="block text-gray-700 font-medium mb-2"
                        >
                          Return Time
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <FontAwesomeIcon
                              icon={faClock}
                              className="text-gray-500"
                            />
                          </div>
                          <input
                            type="time"
                            id="returnTime"
                            name="returnTime"
                            value={formData.returnTime}
                            onChange={handleChange}
                            className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                      >
                        Continue
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Personal Info */}
                {currentStep === 2 && (
                  <div>
                    <h2 className="text-xl font-semibold mb-4">
                      Personal Information
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label
                          htmlFor="firstName"
                          className="block text-gray-700 font-medium mb-2"
                        >
                          First Name
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <FontAwesomeIcon
                              icon={faUser}
                              className="text-gray-500"
                            />
                          </div>
                          <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                            placeholder="Enter first name"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="lastName"
                          className="block text-gray-700 font-medium mb-2"
                        >
                          Last Name
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                          placeholder="Enter last name"
                          required
                        />
                      </div>
                    </div>

                    <div className="mb-4">
                      <label
                        htmlFor="email"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                        placeholder="Enter your email"
                        required
                      />
                    </div>

                    <div className="mb-6">
                      <label
                        htmlFor="phone"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>

                    <div className="flex justify-between">
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className="px-6 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                      >
                        Continue
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Payment */}
                {currentStep === 3 && (
                  <div>
                    <h2 className="text-xl font-semibold mb-4">
                      Payment Information
                    </h2>

                    <div className="mb-4">
                      <label
                        htmlFor="cardName"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        Name on Card
                      </label>
                      <input
                        type="text"
                        id="cardName"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                        placeholder="Enter name on card"
                        required
                      />
                    </div>

                    <div className="mb-4">
                      <label
                        htmlFor="cardNumber"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        Card Number
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                          <FontAwesomeIcon
                            icon={faCreditCard}
                            className="text-gray-500"
                          />
                        </div>
                        <input
                          type="text"
                          id="cardNumber"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, '')
                            if (value.length <= 16) {
                              setFormData((prev) => ({
                                ...prev,
                                cardNumber: value,
                              }))
                            }
                          }}
                          maxLength={16}
                          className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                          placeholder="Enter card number"
                          required
                        />

                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <label
                          htmlFor="cardExpiry"
                          className="block text-gray-700 font-medium mb-2"
                        >
                          Expiration Date
                        </label>
                        <input
                          type="text"
                          id="cardExpiry"
                          name="cardExpiry"
                          value={formData.cardExpiry}
                          onChange={(e) => {
                            let value = e.target.value.replace(/\D/g, '')

                            // Format MM/YY
                            if (value.length > 2) {
                              value = value.slice(0, 2) + '/' + value.slice(2, 4)
                            }
                            if (value.length > 5) value = value.slice(0, 5)

                            setFormData((prev) => ({
                              ...prev,
                              cardExpiry: value,
                            }))
                          }}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                          placeholder="MM/YY"
                          required
                        />

                      </div>

                      <div>
                        <label
                          htmlFor="cardCVC"
                          className="block text-gray-700 font-medium mb-2"
                        >
                          CVC
                        </label>
                        <input
                          type="text"
                          id="cardCVC"
                          name="cardCVC"
                          value={formData.cardCVC}
                          onChange={(e) => {
                            let value = e.target.value.replace(/\D/g, '')
                            if (value.length > 3) value = value.slice(0, 3)

                            setFormData((prev) => ({
                              ...prev,
                              cardCVC: value,
                            }))
                          }}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200 focus:border-blue-500"
                          placeholder="CVC"
                          required
                        />

                      </div>
                    </div>

                    <div className="flex justify-between">
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className="px-6 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                      >
                        Complete Booking
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>

            {/* Summary */}
            <div className="md:w-1/3">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold mb-4">Booking Summary</h3>
                <div className="flex items-center mb-4">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-20 h-16 object-cover rounded-md mr-4"
                  />
                  <div>
                    <h4 className="font-semibold">{car.name}</h4>
                    <p className="text-sm text-gray-600">{car.type}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  {formData.pickupDate && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Pickup:</span>
                      <span>
                        {formData.pickupDate} {formData.pickupTime}
                      </span>
                    </div>
                  )}
                  {formData.returnDate && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Return:</span>
                      <span>
                        {formData.returnDate} {formData.returnTime}
                      </span>
                    </div>
                  )}
                  {formData.pickupLocation && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Location:</span>
                      <span>{formData.pickupLocation}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Duration:</span>
                    <span>
                      {totalDays} day{totalDays !== 1 ? 's' : ''}
                    </span>
                  </div>
                </div>

                <div className="border-t border-gray-300 pt-4 mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Daily Rate:</span>
                    <span>${car.price}/day</span>
                  </div>
                  <div className="flex justify-between font-semibold">
                    <span>Total:</span>
                    <span>${totalPrice}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Booking
