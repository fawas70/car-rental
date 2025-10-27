import React, { useEffect, useState } from "react";
import { getAllCarsApi, deleteCarApi } from "../../services/allApi";
import AdminSidebar from "../components/AdminSidebar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCarSide, faEdit, faTrash, faPlus, faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import Tippy from "@tippyjs/react";
import "tippy.js/dist/tippy.css";

const AdminCars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCars = async () => {
    try {
      const res = await getAllCarsApi();
      setCars(res.data);
    } catch (err) {
      console.error("Error fetching cars:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this car?")) {
      try {
        await deleteCarApi(id);
        setCars(cars.filter((car) => car._id !== id));
      } catch (err) {
        console.error("Error deleting car:", err);
      }
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Available":
        return "bg-green-100 text-green-800";
      case "Rented":
        return "bg-blue-100 text-blue-800";
      case "Maintenance":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) return <p className="p-6">Loading cars...</p>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="hidden md:block w-64 bg-white shadow-lg">
        <AdminSidebar />
      </aside>
      <main className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <FontAwesomeIcon icon={faCarSide} /> Cars Management
          </h1>
          <Link
            to="/admin-cars/add"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded flex items-center gap-2"
          >
            <FontAwesomeIcon icon={faPlus} /> Add Car
          </Link>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block">
          <table className="w-full table-auto bg-white rounded-lg shadow overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left">Car</th>
                <th className="p-3 text-left">Price</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {cars.map((car) => (
                <tr key={car._id} className="hover:bg-gray-50 transition">
                  <td className="p-3 flex items-center gap-3">
                    <img
                      src={car.image ? `http://localhost:4000/uploads/${car.image}` : '/placeholder.png'}
                      alt={car.name}
                      className="w-32 h-20 md:w-40 md:h-24 object-cover rounded-lg shadow"
                    />
                    <span>{car.name}</span>
                  </td>
                  <td className="p-3">${car.price}</td>
                  <td className="p-3">
                    <div className={`inline-flex items-center px-3 py-1 rounded-full ${getStatusClass(car.status)} gap-2`}>
                      <FontAwesomeIcon icon={faCircleCheck} size="sm" />
                      <span>{car.status}</span>
                    </div>
                  </td>

                  <td className="p-3 text-right">
                    <div className="flex justify-end gap-3">
                      <Tippy content="Edit">
                        <Link
                          to={`/admin-cars/edit/${car._id}`}
                          className="text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 p-2 rounded transition"
                        >
                          <FontAwesomeIcon icon={faEdit} />
                        </Link>
                      </Tippy>
                      <Tippy content="Delete">
                        <button
                          onClick={() => handleDelete(car._id)}
                          className="text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 p-2 rounded transition"
                        >
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      </Tippy>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden flex flex-col gap-4">
          {cars.map((car) => (
            <div key={car._id} className="bg-white shadow rounded-lg p-4 flex justify-between items-center gap-4">
              <div className="flex gap-4 items-center">
                <img
                  src={car.image ? `http://localhost:4000/uploads/${car.image}` : '/placeholder.png'}
                  alt={car.name}
                  className="w-24 h-16 object-cover rounded"
                />
                <div>
                  <h2 className="font-semibold text-lg">{car.name}</h2>
                  <p className="text-gray-600">${car.price}</p>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full ${getStatusClass(car.status)} text-sm gap-2`}>
                    <FontAwesomeIcon icon={faCircleCheck} size="sm" />
                    {car.status}
                  </span>
                </div>
              </div>
              <div className="flex flex-col md:flex-row gap-2">
                <Tippy content="Edit">
                  <Link
                    to={`/admin-cars/edit/${car._id}`}
                    className="text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 p-2 rounded transition"
                  >
                    <FontAwesomeIcon icon={faEdit} />
                  </Link>
                </Tippy>
                <Tippy content="Delete">
                  <button
                    onClick={() => handleDelete(car._id)}
                    className="text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 p-2 rounded transition"
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                </Tippy>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default AdminCars;
