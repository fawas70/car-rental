require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const route = require('./routes');
require('./databaseConnection');

const carRentalServer = express();

carRentalServer.use(cors());
carRentalServer.use(express.json());
carRentalServer.use(route);

// Serve uploaded images
carRentalServer.use('/uploads', express.static(path.join(__dirname, 'uploads')));

carRentalServer.use('/uploads', express.static('uploads'));


const PORT = process.env.PORT || 4000;
carRentalServer.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});
