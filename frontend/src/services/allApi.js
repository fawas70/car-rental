import { commonApi } from "./commonApi";
import { serverUrl } from "./serverUrl";

// ================= USER APIS =================

// register POST
export const registerApi = async (reqBody) => {
  return await commonApi('POST', `${serverUrl}/register`, reqBody);
};

// login POST
export const loginApi = async (reqBody) => {
  return await commonApi('POST', `${serverUrl}/login`, reqBody);
};

// Google login POST
export const googleLoginApi = async (reqBody) => {
  return await commonApi('POST', `${serverUrl}/google-login`, reqBody);
};

// ================= CAR APIS =================

// Get all cars (GET)
export const getAllCarsApi = async () => {
  return await commonApi('GET', `${serverUrl}/api/car/get`);
};

// Add a car (POST - multipart/form-data)
export const addCarApi = async (formData) => {
  return await commonApi('POST', `${serverUrl}/api/car/add`, formData, {
    'Content-Type': 'multipart/form-data',
  });
};

// Update a car (PUT - multipart/form-data)
export const updateCarApi = async (id, formData) => {
  return await commonApi('PUT', `${serverUrl}/api/car/update/${id}`, formData, {
    'Content-Type': 'multipart/form-data',
  });
};

// Delete a car (DELETE)
export const deleteCarApi = async (id) => {
  return await commonApi('DELETE', `${serverUrl}/api/car/delete/${id}`);
};
