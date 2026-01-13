import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

// Users
export const getUsers = async () => {
  const { data } = await axios.get(`${API_BASE}/users`);
  return data;
};

export const getUser = async (id) => {
  const { data } = await axios.get(`${API_BASE}/users/${id}`);
  return data;
};

export const createUser = async (user) => {
  const { data } = await axios.post(`${API_BASE}/users`, user);
  return data;
};

export const updateUser = async (id, user) => {
  const { data } = await axios.put(`${API_BASE}/users/${id}`, user);
  return data;
};

export const deleteUser = async (id) => {
  await axios.delete(`${API_BASE}/users/${id}`);
};

// Products
export const getProducts = async () => {
  const { data } = await axios.get(`${API_BASE}/products`);
  return data;
};

export const getProduct = async (id) => {
  const { data } = await axios.get(`${API_BASE}/products/${id}`);
  return data;
};

export const createProduct = async (product) => {
  const { data } = await axios.post(`${API_BASE}/products`, product);
  return data;
};

export const updateProduct = async (id, product) => {
  const { data } = await axios.put(`${API_BASE}/products/${id}`, product);
  return data;
};

export const deleteProduct = async (id) => {
  await axios.delete(`${API_BASE}/products/${id}`);
};

export const getOrders = async () => {
  const { data } = await axios.get(`${API_BASE}/carts`);
  return data;
};

export const getOrdersByUser = async (userId) => {
  const { data } = await axios.get(`${API_BASE}/carts/user/${userId}`);
  return data;
};

export const createOrder = async (order) => {
  const { data } = await axios.post(`${API_BASE}/carts`, order);
  return data;
};

export const updateOrder = async (id, order) => {
  const { data } = await axios.put(`${API_BASE}/carts/${id}`, order);
  return data;
};

export const deleteOrder = async (id) => {
  await axios.delete(`${API_BASE}/carts/${id}`);
};

export const login = async (username, password) => {
  const { data } = await axios.post(`${API_BASE}/auth/login`, {
    username,
    password,
  });
  return data;
};