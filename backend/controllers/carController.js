// controllers/carController.js
const Car = require('../model/carModel');

exports.addCarController = async (req, res) => {
  try {
    const { name, price, category, status, seats, year, transmission, fuelType } = req.body;
    const image = req.file ? req.file.filename : null;

    const newCar = new Car({
      name,
      price,
      category,
      status,
      image,
      details: { // <-- must be nested under 'details'
        seats,
        year,
        transmission,
        fuelType,
      },
    });

    await newCar.save();
    res.status(200).json(newCar);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add car", error: err.message });
  }
};



// ---------------- GET ALL CARS ----------------
exports.getAllCarsController = async (req, res) => {
  try {
    const allCars = await Car.find();
    res.status(200).json(allCars);
  } catch (err) {
    console.error('Error fetching cars:', err);
    res.status(500).json('Something went wrong while fetching cars.');
  }
};

// ---------------- UPDATE CAR ----------------
exports.updateCarController = async (req, res) => {
  const { id } = req.params;
  const { name, price, status, category, seats, year, transmission, fuelType } = req.body;

  try {
    const image = req.file ? req.file.filename : undefined;
    const updatedData = {
      name,
      price,
      status,
      category, // include category
      details: { // nested details
        year,
        transmission,
        seats,
        fuelType,
      },
    };
    if (image) updatedData.image = image;

    const updatedCar = await Car.findByIdAndUpdate(id, updatedData, { new: true });
    if (!updatedCar) return res.status(404).json('Car not found.');

    res.status(200).json(updatedCar);
  } catch (err) {
    console.error('Error updating car:', err);
    res.status(500).json('Something went wrong while updating car.');
  }
};


// ---------------- DELETE CAR ----------------
exports.deleteCarController = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedCar = await Car.findByIdAndDelete(id);
    if (!deletedCar) return res.status(404).json('Car not found.');
    res.status(200).json('Car deleted successfully.');
  } catch (err) {
    console.error('Error deleting car:', err);
    res.status(500).json('Something went wrong while deleting car.');
  }
};
