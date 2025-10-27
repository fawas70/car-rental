import { faFacebook, faInstagram, faLinkedin, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-6 py-12">
        
        {/* Brand Info */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">CarGo</h3>
          <p className="text-sm leading-relaxed">
            Your trusted partner for car rentals. 
            Quality vehicles at affordable prices, 
            making every journey smooth and memorable.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li className="hover:text-blue-400 transition cursor-pointer">
              <FontAwesomeIcon icon={faArrowRight} className="mr-2 text-blue-400" />
              Home
            </li>
            <li className="hover:text-blue-400 transition cursor-pointer">
              <FontAwesomeIcon icon={faArrowRight} className="mr-2 text-blue-400" />
              Cars
            </li>
            <li className="hover:text-blue-400 transition cursor-pointer">
              <FontAwesomeIcon icon={faArrowRight} className="mr-2 text-blue-400" />
              Contacts
            </li>
          </ul>
        </div>

        {/* Car Categories */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Car Categories</h3>
          <ul className="space-y-2">
            <li className="hover:text-blue-400 transition cursor-pointer">Economy</li>
            <li className="hover:text-blue-400 transition cursor-pointer">SUV</li>
            <li className="hover:text-blue-400 transition cursor-pointer">Luxury</li>
            <li className="hover:text-blue-400 transition cursor-pointer">Vans</li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
          <p className="text-sm mb-4">Let us be social</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-500 transition">
              <FontAwesomeIcon icon={faInstagram} size="lg" />
            </a>
            <a href="#" className="hover:text-blue-500 transition">
              <FontAwesomeIcon icon={faTwitter} size="lg" />
            </a>
            <a href="#" className="hover:text-blue-500 transition">
              <FontAwesomeIcon icon={faFacebook} size="lg" />
            </a>
            <a href="#" className="hover:text-blue-500 transition">
              <FontAwesomeIcon icon={faLinkedin} size="lg" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-400">
        © {new Date().getFullYear()} CarGo. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
