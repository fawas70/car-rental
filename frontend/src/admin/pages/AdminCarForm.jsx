import React, { useState } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import 'react-toastify/dist/ReactToastify.css';

import { useNavigate, useParams } from 'react-router-dom';
import { addCarApi, updateCarApi } from '../../services/allApi';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCar, faArrowLeft, faSave, faImage, faUpload, faTimes } from '@fortawesome/free-solid-svg-icons';
import { toast, ToastContainer } from 'react-toastify';

const AdminCarForm = ({ isEdit = false }) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    status: 'Available',
    year: '',
    seats: '',
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    category: '', // <-- add this
    image: null,
  });



  const categories = ['Sedan', 'SUV', 'Hatchback', 'Convertible', 'Truck', 'Van','sports'];


  const [imagePreview, setImagePreview] = useState('');
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (!!errors[name]) setErrors({ ...errors, [name]: null });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });

      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Car name is required';
    if (!formData.price.trim()) newErrors.price = 'Price is required';
    if (isNaN(Number(formData.price))) newErrors.price = 'Price must be a number';
    if (!formData.year.trim()) newErrors.year = 'Year is required';
    if (isNaN(Number(formData.year))) newErrors.year = 'Year must be a number';
    if (!formData.seats.trim()) newErrors.seats = 'Seats are required';
    if (!formData.category.trim()) newErrors.category = 'Category is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const sendData = new FormData();
    Object.keys(formData).forEach((key) => {
      if (formData[key]) sendData.append(key, formData[key]);
    });


    try {
      if (isEdit) await updateCarApi(id, sendData);
      else await addCarApi(sendData);
      toast.success(isEdit ? 'Car updated successfully!' : 'Car added successfully!');
      navigate('/admin-cars');
    } catch (err) {
      console.error('Error:', err);
      alert('Something went wrong while saving the car.');
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="hidden md:block w-64 bg-white shadow-lg">
        <AdminSidebar />
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 md:p-10">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <FontAwesomeIcon icon={faCar} /> {isEdit ? 'Edit Car' : 'Add New Car'}
          </h1>
          <button
            onClick={() => navigate('/admin-cars')}
            className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <FontAwesomeIcon icon={faArrowLeft} /> Back
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-md rounded-xl p-6 md:p-8 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Left Column: Details */}
          <div className="md:col-span-2 space-y-4">
            <div>
              <label className="block font-semibold mb-1">Car Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Toyota Corolla"
                className={`w-full p-3 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg`}
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-1">Price (per day)</label>
                <input
                  type="text"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="50"
                  className={`w-full p-3 border ${errors.price ? 'border-red-500' : 'border-gray-300'} rounded-lg`}
                />
                {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
              </div>
              <div>
                <label className="block font-semibold mb-1">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                >
                  <option>Available</option>
                  <option>Rented</option>
                  <option>Maintenance</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block font-semibold mb-1">Year</label>
                <input
                  type="text"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  placeholder="2025"
                  className={`w-full p-3 border ${errors.year ? 'border-red-500' : 'border-gray-300'} rounded-lg`}
                />
                {errors.year && <p className="text-red-500 text-sm mt-1">{errors.year}</p>}
              </div>
              <div>
                <label className="block font-semibold mb-1">Seats</label>
                <input
                  type="text"
                  name="seats"
                  value={formData.seats}
                  onChange={handleChange}
                  placeholder="5"
                  className={`w-full p-3 border ${errors.seats ? 'border-red-500' : 'border-gray-300'} rounded-lg`}
                />
                {errors.seats && <p className="text-red-500 text-sm mt-1">{errors.seats}</p>}
              </div>
              <div>
                <label className="block font-semibold mb-1">Transmission</label>
                <select
                  name="transmission"
                  value={formData.transmission}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                >
                  <option>Automatic</option>
                  <option>Manual</option>
                  <option>Semi-Automatic</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Fuel Type</label>
              <select
                name="fuelType"
                value={formData.fuelType}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg"
              >
                <option>Gasoline</option>
                <option>Diesel</option>
                <option>Electric</option>
                <option>Hybrid</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`w-full p-3 border ${errors.category ? 'border-red-500' : 'border-gray-300'} rounded-lg`}
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
            </div>


          </div>

          {/* Right Column: Image */}
          <div className="space-y-4">
            <label className="block font-semibold mb-1">Car Image</label>
            <div className="border border-dashed border-gray-300 rounded-lg p-4 flex flex-col items-center">
              {imagePreview ? (
                <div className="relative w-full mb-4">
                  <img
                    src={imagePreview}
                    alt="preview"
                    className="rounded-lg w-full h-64 object-cover hover:scale-105 transition-transform"
                  />
                  <button
                    type="button"
                    className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-red-100"
                    onClick={() => {
                      setFormData({ ...formData, image: null });
                      setImagePreview('');
                    }}
                  >
                    <FontAwesomeIcon icon={faTimes} />
                  </button>
                </div>
              ) : (
                <div className="text-gray-400 text-center mb-4">
                  <FontAwesomeIcon icon={faImage} size="3x" />
                  <p>No image selected</p>
                </div>
              )}
              <label className="cursor-pointer bg-blue-50 text-blue-600 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-100 transition">
                <FontAwesomeIcon icon={faUpload} />
                {imagePreview ? 'Change Image' : 'Upload Image'}
                <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
              </label>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Recommended: 800x600px, JPG or PNG
              </p>
            </div>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 w-full mt-4 transition"
            >
              <FontAwesomeIcon icon={faSave} />
              {isEdit ? 'Update Car' : 'Save Car'}
            </button>
          </div>
        </form>
        <ToastContainer position='top-center' autoClose={2000} theme='colored' />
      </main>
    </div>

  );
};

export default AdminCarForm;
