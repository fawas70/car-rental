import React, { useEffect, useState } from "react";
import Footer from "../../components/Footer";
import Header from "../components/Header";
import { Link } from "react-router-dom";
import { getAllCarsApi } from "../../services/allApi";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGasPump, faBolt } from "@fortawesome/free-solid-svg-icons";

const CarList = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [categories, setCategories] = useState(["All"]);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await getAllCarsApi(); // Fetch all cars
        const fetchedCars = res.data;
        setCars(fetchedCars);

        // Get unique categories from backend (or empty string if missing)
        const uniqueCategories = [
          "All",
          ...new Set(fetchedCars.map((car) => car.category || "Uncategorized"))
        ];
        setCategories(uniqueCategories);
      } catch (err) {
        console.error("Error fetching cars:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  const filteredCars =
    filter === "All" ? cars : cars.filter((car) => (car.category || "Uncategorized") === filter);

  return (
    <>
      <Header />

      <div className="flex flex-col bg-gray-50 min-h-screen p-6">
        <div className="flex flex-1">
          {/* Sidebar */}
          <aside className="w-1/4 hidden lg:block bg-white shadow-md rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Available Cars</h2>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Filters</h3>
            <ul className="space-y-3 text-sm">
              {categories.map((cat) => (
                <li key={cat}>
                  <label className="flex items-center gap-3 cursor-pointer hover:text-blue-600 transition">
                    <input
                      type="radio"
                      name="category"
                      value={cat}
                      checked={filter === cat}
                      onChange={() => setFilter(cat)}
                      className="accent-blue-600"
                    />
                    {cat}
                  </label>
                </li>
              ))}
            </ul>
          </aside>

          {/* Car Grid */}
          <main className="flex-1 pl-0 lg:pl-6">
            {loading ? (
              <div className="flex justify-center items-center mt-10">
                <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-16 w-16"></div>
              </div>
            ) : filteredCars.length === 0 ? (
              <p className="text-center text-gray-600 mt-10">No cars available.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCars.map((car) => {
                  const seats = car.details?.seats ?? car.seats ?? "N/A";
                  const year = car.details?.year ?? car.year ?? "N/A";
                  const transmission = car.details?.transmission ?? car.transmission ?? "N/A";
                  const fuelType = car.details?.fuelType ?? car.fuelType ?? "N/A";

                  return (
                    <div key={car._id} className="bg-white rounded-xl shadow-md p-5 hover:shadow-2xl transition">
                      <img
                        src={car.image ? `http://localhost:4000/uploads/${car.image}` : "/placeholder.png"}
                        alt={car.name}
                        className="w-full h-52 object-cover rounded"
                      />
                      <h3 className="text-lg font-semibold text-gray-800 mt-3">{car.name}</h3>
                      <p className="text-blue-600 font-bold text-lg">${car.price}/day</p>

                      <div className="flex justify-between text-gray-500 text-sm mt-2">
                        <span>Seats: {seats}</span>
                        <span>Year: {year}</span>
                      </div>

                      <div className="flex justify-between text-gray-500 text-sm mt-1">
                        <span>Transmission: {transmission}</span>
                        <span>
                          Fuel: {fuelType === "Electric" ? (
                            <FontAwesomeIcon icon={faBolt} />
                          ) : (
                            <FontAwesomeIcon icon={faGasPump} />
                          )}{" "}
                          {fuelType}
                        </span>
                      </div>

                      <p className="text-gray-500 text-sm mt-1">Status: {car.status}</p>

                      <Link
                        to={`/cardetails/${car._id}`}
                        className="block w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white text-center py-2 rounded-lg transition"
                      >
                        View Details
                      </Link>
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />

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

export default CarList;
