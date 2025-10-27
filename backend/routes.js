const express = require('express');
const userController = require('./controllers/userController');
const carController = require('./controllers/carController');
const upload = require('./middleware/uploadMiddleware'); // make sure path is correct

const route = express.Router();

// User routes
route.post('/register', userController.registerController);
route.post('/login', userController.loginController);
route.post('/google-login', userController.googleLoginController);

// Car routes
route.post('/api/car/add', upload.single('image'), carController.addCarController);
route.get('/api/car/get', carController.getAllCarsController);
route.put('/api/car/update/:id', upload.single('image'), carController.updateCarController);
route.delete('/api/car/delete/:id', carController.deleteCarController);

module.exports = route;
