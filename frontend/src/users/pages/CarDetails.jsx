import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsers,
  faTachometerAlt,
  faGasPump,
  faBatteryFull,
  faCheck,
  faArrowLeft,
  faCogs,
  faSuitcase,
  faTachometer
} from "@fortawesome/free-solid-svg-icons";
import Header from "../components/Header";
import Footer from "../../components/Footer";

const cars = [
  {
    id: "1",
    name: "Toyota Camry",
    type: "Sedan",
    category: "economy",
    description:
      "The Toyota Camry is a comfortable and reliable sedan, perfect for business trips or family vacations.",
    images: [
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1000&q=80",
    ],
    price: 59,
    seats: 5,
    doors: 4,
    luggage: 3,
    mileage: "Unlimited",
    fuel: "Gasoline",
    transmission: "Automatic",
    airConditioning: true,
    navigation: true,
    bluetooth: true,
    parkingSensors: true,
    backupCamera: true,
  },
  {
    id: "2",
    name: "Honda CR-V",
    type: "SUV",
    category: "suv",
    description:
      "The Honda CR-V offers versatility and comfort for all your adventures.",
    images: [
       "https://images.pexels.com/photos/6894421/pexels-photo-6894421.jpeg",
    ],
    price: 79,
    seats: 5,
    doors: 5,
    luggage: 4,
    mileage: "Unlimited",
    fuel: "Gasoline",
    transmission: "Automatic",
    airConditioning: true,
    navigation: true,
    bluetooth: true,
    parkingSensors: true,
    backupCamera: true,
  },
  {
    id: '3',
    name: 'Tesla Model 3',
    type: 'Electric',
    category: 'luxury',
    description:
      'Experience the future of driving with the Tesla Model 3. This all-electric sedan offers cutting-edge technology, impressive range, and exhilarating performance with zero emissions.',
    images: [
            'https://www.completecar.ie/img/testdrives/9994_large.jpg'     
    ],
    price: 109,
    seats: 5,
    doors: 4,
    luggage: 2,
    mileage: 'Unlimited',
    fuel: 'Electric',
    transmission: 'Automatic',
    airConditioning: true,
    navigation: true,
    bluetooth: true,
    parkingSensors: true,
    backupCamera: true,
    autopilot: true,
  },
  {
    id: '4',
    name: 'Ford Mustang',
    type: 'Sports',
    category: 'luxury',
    description:
      'The Ford Mustang is an iconic American pony car known for its muscular, timeless design with strong creases and signature rectangular tail lamps. It offers a thrilling, adrenaline-driven driving experience thanks to its potent V8 engine and responsive performance.',
    images: [
      'https://imgcdn.zigwheels.ph/large/gallery/exterior/7/1886/ford-mustang-front-angle-low-view-884127.jpg',
    ],
    price: 109,
    seats: 5,
    doors: 4,
    luggage: 2,
    mileage: 'Unlimited',
    fuel: 'Gasoline',
    transmission: 'Automatic',
    airConditioning: true,
    navigation: true,
    bluetooth: true,
    parkingSensors: true,
    backupCamera: true,
    autopilot: true,
  },
  {
    id: "5",
    name: "Toyota Sienna",
    type: "Minivan",
    category: "Minivan",
    description:
      "The Toyota Sienna is a spacious minivan ideal for family trips, offering comfort and ample cargo space.",
    images: [
      "https://images.unsplash.com/photo-1551836989-b4622a17a792?auto=format&fit=crop&w=1000&q=80",
    ],
    price: 89,
    seats: 7,
    doors: 5,
    luggage: 4,
    mileage: "Unlimited",
    fuel: "Gasoline",
    transmission: "Automatic",
    airConditioning: true,
    navigation: true,
    bluetooth: true,
    parkingSensors: true,
    backupCamera: true,
  },
  {
    id: "6",
    name: "Hyundai Elantra",
    type: "Sedan",
    category: "Economy",
    description:
      "The Hyundai Elantra is a compact sedan offering excellent fuel economy, comfort, and reliability.",
    images: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80",
    ],
    price: 49,
    seats: 5,
    doors: 4,
    luggage: 3,
    mileage: "Unlimited",
    fuel: "Gasoline",
    transmission: "Automatic",
    airConditioning: true,
    navigation: true,
    bluetooth: true,
    parkingSensors: true,
    backupCamera: true,
  },

];

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = cars.find((c) => c.id === id);

  if (!car) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Car not found</h2>
        <Link to="/carlist" className="text-blue-600 font-medium flex items-center justify-center">
          <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
          Back to all cars
        </Link>
      </div>
    );
  }

  const handleBookNow = () => {
    navigate(`/booking/${id}`);
  };

  return (
   <>
    <Header/>
    <div className="container mx-auto px-4 py-8">
      <Link to="/carlist" className="flex items-center text-blue-600 font-medium mb-6">
        <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
        Back to all cars
      </Link>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
      
       {/* Car Image */}
<div className="relative w-full" style={{ height: "500px" }}>
  <img
    src={car.images[0]}
    alt={car.name}
    className="w-full h-full object-cover"
  />
  <div className="absolute top-0 right-0 bg-blue-600 text-white px-3 py-1 m-4 rounded-full text-sm font-medium">
    {car.type}
  </div>
</div>


        {/* Car Info */}
        <div className="p-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">{car.name}</h1>
              <div className="flex items-center text-sm text-gray-600 mb-4">
                <FontAwesomeIcon icon={faUsers} className="mr-1 text-blue-600" />
                <span className="mr-4">{car.seats} seats</span>
                <span className="mr-4">{car.doors} doors</span>
                <FontAwesomeIcon icon={faSuitcase} className="mr-1 text-blue-600" />
                <span>{car.luggage} luggage</span>
              </div>
              <p className="text-gray-700">{car.description}</p>
            </div>

            <div className="mt-6 md:mt-0 bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <span className="text-3xl font-bold text-blue-600">
                  ${car.price}
                </span>
                <span className="text-gray-500 ml-1">/day</span>
              </div>
              <button
                onClick={handleBookNow}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
              >
                Book Now
              </button>
            </div>
          </div>

          {/* Specifications */}
          <div className="border-t pt-6">
            <h2 className="text-xl font-bold mb-4">Specifications</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="flex items-center">
                <FontAwesomeIcon icon={faTachometer} className="text-blue-600 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Mileage</p>
                  <p className="font-medium">{car.mileage}</p>
                </div>
              </div>
              <div className="flex items-center">
                {car.fuel === "Electric" ? (
                  <FontAwesomeIcon icon={faBatteryFull} className="text-blue-600 mr-2" />
                ) : (
                  <FontAwesomeIcon icon={faGasPump} className="text-blue-600 mr-2" />
                )}
                <div>
                  <p className="text-sm text-gray-500">Fuel Type</p>
                  <p className="font-medium">{car.fuel}</p>
                </div>
              </div>
              <div className="flex items-center">
                <FontAwesomeIcon icon={faCogs} className="text-blue-600 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Transmission</p>
                  <p className="font-medium">{car.transmission}</p>
                </div>
              </div>
              <div className="flex items-center">
                <FontAwesomeIcon icon={faUsers} className="text-blue-600 mr-2" />
                <div>
                  <p className="text-sm text-gray-500">Capacity</p>
                  <p className="font-medium">{car.seats} Persons</p>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="border-t pt-6">
            <h2 className="text-xl font-bold mb-4">Features</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {car.airConditioning && (
                <div className="flex items-center">
                  <FontAwesomeIcon icon={faCheck} className="text-blue-600 mr-2" />
                  <span>Air Conditioning</span>
                </div>
              )}
              {car.navigation && (
                <div className="flex items-center">
                  <FontAwesomeIcon icon={faCheck} className="text-blue-600 mr-2" />
                  <span>Navigation System</span>
                </div>
              )}
              {car.bluetooth && (
                <div className="flex items-center">
                  <FontAwesomeIcon icon={faCheck} className="text-blue-600 mr-2" />
                  <span>Bluetooth</span>
                </div>
              )}
              {car.parkingSensors && (
                <div className="flex items-center">
                  <FontAwesomeIcon icon={faCheck} className="text-blue-600 mr-2" />
                  <span>Parking Sensors</span>
                </div>
              )}
              {car.backupCamera && (
                <div className="flex items-center">
                  <FontAwesomeIcon icon={faCheck} className="text-blue-600 mr-2" />
                  <span>Backup Camera</span>
                </div>
              )}
              {car.autopilot && (
                <div className="flex items-center">
                  <FontAwesomeIcon icon={faCheck} className="text-blue-600 mr-2" />
                  <span>Auto Pilot</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
     <Footer/>
    </>
   
  );
};

export default CarDetails;
