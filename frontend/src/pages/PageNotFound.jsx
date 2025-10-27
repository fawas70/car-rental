import React from 'react'
import { Link } from 'react-router-dom'

const PageNotFound = () => {
  return (
    <>
    <div className='w-full h-screen flex justify-center items-center'>
        <div className='md:grid grid-cols-3'>
            <div></div>
            <div>
                <img src="https://cdn.dribbble.com/userupload/24450589/file/original-7a69eb5b87401ce59325c3291535aebc.gif" alt=" page Not Found" />
                <p>Oh No !!</p>
                <h1 className='md:text-5xl text-2xl'>Look like You are Lost</h1>
                <p>This page you are loooking for is not available</p>
                <Link to={'/'}> <button className='mt-4 px-4 bg-blue-400 text-white rounded hover:border hover:border-blue-900 hover:bg-white hover:text-blue-600 cursor-pointer'>BAck Home</button> </Link>
            </div>
          <div></div>
        </div>

    </div>
    </>
  )
}

export default PageNotFound