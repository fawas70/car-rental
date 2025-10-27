import { faFacebook, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faAddressCard, faPowerOff } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  const [status, setStatus] = useState(false)

  return (
    <>
      {/* Top Section */}
      <div className="md:grid grid-cols-3 items-center py-2">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src="https://media.istockphoto.com/id/1332607862/vector/car-rental-logo-template-design.jpg?s=612x612&w=0&k=20&c=Z7HXnGff9rQIvLWgrYT0E8oge2NMlLg5v0ZB1dCe4zM="
            alt="logo"
            style={{ width: '70px', height: '70px' }}
          />
          <h1 className="text-2xl md:hidden ms-2">CarGo</h1>
        </div>

        {/* Center Title */}
        <div className="md:flex justify-center items-center hidden">
          <h1 className="text-3xl font-bold">CarGo</h1>
        </div>

        {/* Right Icons */}
        <div className="md:flex justify-end items-center hidden">
          <FontAwesomeIcon icon={faInstagram} className="me-3 cursor-pointer" />
          <FontAwesomeIcon icon={faTwitter} className="me-3 cursor-pointer" />
          <FontAwesomeIcon icon={faFacebook} className="me-3 cursor-pointer" />

          {/* Account Info directly */}
          <div className="flex items-center space-x-4 ms-4">
            
           <Link to={'/login'}>
              <button className="flex items-center text-red-600 me-4">
                <FontAwesomeIcon icon={faPowerOff} className="me-2" />
                Logout
              </button>
           </Link>
          </div>
        </div>
      </div>

     
      <nav className="p-3 w-full bg-gray-900 text-white md:flex justify-center">
       
        <div className="flex justify-between px-3 md:hidden">
          <span
            onClick={() => setStatus(!status)}
            className="text-2xl cursor-pointer"
          >
            ☰
          </span>
          
          <div className="flex items-center space-x-3">
           
           <Link to={'/login'}>
              <button className="flex items-center text-red-400">
                <FontAwesomeIcon icon={faPowerOff} className="me-2" />
                Logout
              </button>
           </Link>
          </div>
        </div>

        {/* Nav Links */}
        <ul
          className={
            status ? 'block md:flex text-center mt-3 md:mt-0' : 'hidden md:flex'
          }
        >
          <li className="mx-4">
            <Link to="/">Home</Link>
          </li>
          <li className="mx-4">
            <Link to="/carlist">Cars</Link>
          </li>
           <li className="mx-4">
            <Link to="/user-account">Acount Info</Link>
          </li>
          <li className="mx-4">
            <Link to="/contact">Contact</Link>
          </li>
          
        </ul>
      </nav>
    </>
  )
}

export default Header
