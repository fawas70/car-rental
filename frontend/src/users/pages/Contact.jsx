import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMapMarkerAlt, faEnvelope, faPhone, faHouse } from '@fortawesome/free-solid-svg-icons'
import Header from '../components/Header'
import Footer from '../../components/Footer'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Message sent successfully!')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (

    <>
    <Header/>
    <div className="min-h-screen bg-gray-100 py-12 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        

        {/* Page Title */}
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">Contact Us</h1>

        <div className="flex flex-col md:flex-row gap-10">
          {/* Contact Info */}
          <div className="md:w-1/3 bg-white p-8 rounded-xl shadow-lg space-y-8 hover:shadow-2xl transition-shadow duration-300">
            <h2 className="text-2xl font-semibold text-gray-700 mb-6">Contact Information</h2>

            <div className="flex items-start gap-4">
              <FontAwesomeIcon icon={faMapMarkerAlt} className="text-blue-600 text-xl mt-1" />
              <div>
                <h3 className="font-semibold text-gray-600">Address</h3>
                <p className="text-gray-500 mt-1">123 Main Street, Kakkanad, Kerala, India</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FontAwesomeIcon icon={faEnvelope} className="text-blue-600 text-xl mt-1" />
              <div>
                <h3 className="font-semibold text-gray-600">Email</h3>
                <p className="text-gray-500 mt-1">CarGo@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FontAwesomeIcon icon={faPhone} className="text-blue-600 text-xl mt-1" />
              <div>
                <h3 className="font-semibold text-gray-600">Phone</h3>
                <p className="text-gray-500 mt-1">+91 9867975434</p>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="mt-6 rounded-xl overflow-hidden shadow-md">
              <iframe
                title="Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62865.55959330019!2d76.27273867467053!3d10.008806926369909!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080c8e94a07a07%3A0x49921cdfae82660!2sKakkanad%2C%20Kerala!5e0!3m2!1sen!2sin!4v1758447510222!5m2!1sen!2sin"
                width="100%"
                height="250"
                className="border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:w-2/3 bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <h2 className="text-2xl font-semibold text-gray-700 mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:border-blue-500 transition"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:border-blue-500 transition"
                />
              </div>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                required
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:border-blue-500 transition"
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows="6"
                required
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:border-blue-500 transition resize-none"
              ></textarea>

              <button
                type="submit"
                className="w-full md:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  )
}

export default Contact
