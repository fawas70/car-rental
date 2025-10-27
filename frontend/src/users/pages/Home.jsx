import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../../components/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsers, faGasPump, faBolt, faMagnifyingGlass, faCalendar, faCircleCheck } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import { getAllCarsApi } from '../../services/allApi';

const Home = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  

useEffect(() => {
  const fetchCars = async () => {
    try {
      const res = await getAllCarsApi();
      setCars(res.data);
      console.log(res.data); // debug
    } catch (err) {
      console.error('Error fetching cars:', err);
    } finally {
      setLoading(false);
    }
  };
  fetchCars();
}, []);


  return (
    <>
      <Header />

      {/* Hero Section */}
      <header className='flex justify-center items-center'>
        <div className='grid grid-cols-3 w-full bg-blue-950' style={{ height: '500px' }}>
          <div></div>
          <div className='flex text-white justify-center items-center flex-col'>
            <h1 className='text-5xl font-bold text-center'>Find Your Perfect Rental Car</h1>
            <p>Explore our wide range of vehicles at competitive prices</p>
            <div className='flex mt-10 w-full relative'>
              <input
                type="text"
                placeholder='Search Cars'
                className='p-2 bg-white rounded-2xl placeholder-gray-500 w-full text-black'
              />
              <FontAwesomeIcon icon={faMagnifyingGlass} className='text-black absolute right-4 top-2.5' />
            </div>
          </div>
          <div></div>
        </div>
      </header>

      {/* Featured Vehicles */}
      <section className='md:p-10 p-5 w-full'>
        <h2 className='text-2xl font-bold text-center mb-5'>Featured Vehicles</h2>

        {loading ? (
          <div className='flex justify-center items-center mt-10'>
            <div className='loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-16 w-16'></div>
          </div>
        ) : cars.length === 0 ? (
          <p className='text-center text-gray-600 mt-10'>No cars available at the moment.</p>
        ) : (
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {cars.map(car => (
  <div key={car._id} className='p-3 shadow rounded-lg'>
    {/* Car Image */}
    <img
      src={car.image ? `http://localhost:4000/uploads/${car.image}` : '/placeholder.png'}
      alt={car.name}
      className='w-full h-48 object-cover rounded'
    />
    
    {/* Car Name */}
    <h4 className='text-black font-bold text-center mt-2'>{car.name}</h4>

    {/* Price & Seats */}
    <div className='flex justify-between mt-2 text-gray-700'>
      <h5>
        <span className='text-blue-600 font-bold'>${car.price}</span>/day
      </h5>
      
    </div>

    {/* Transmission, Year, Status, Fuel */}
    <div className='text-start mt-1 text-gray-700 space-y-1'>
      
      
      <h5>
        Status: <span className={car.status === 'Available' ? 'text-green-600' : 'text-red-600'}>
          {car.status}
        </span>
      </h5>
     
    </div>

    {/* View Details */}
    <div className='mt-2'>
      <Link
        to={`/cardetails/${car._id}`}
        className='bg-blue-600 text-white rounded w-full p-2 block text-center hover:bg-white hover:text-blue-600 border border-blue-700 transition'
      >
        View Details
      </Link>
    </div>
  </div>
))}

          </div>
        )}
      </section>

      <Footer />

      {/* Spinner CSS */}
      <style>{`
        .loader {
          border-top-color: #3498db;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
};

export default Home;
