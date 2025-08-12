import axios from "axios";

const BASE_URL = "http://localhost:5000/auth";

export const registerUser = async (email, password) => {
  try {
    const res = await axios.post(`${BASE_URL}/register`, { email, password });
    return { status: res.status, data: res.data };
  } catch (error) {
    if (error.response) {
      return { status: error.response.status, data: error.response.data };
    }
    return { status: 500, data: { message: "Network error" } };
  }
};

export const loginUser = async (email, password) => {
  try {
    const res = await axios.post(`${BASE_URL}/login`, { email, password });
    return { status: res.status, data: res.data };
  } catch (error) {
    if (error.response) {
      return { status: error.response.status, data: error.response.data };
    }
    return { status: 500, data: { message: "Network error" } };
  }
};
