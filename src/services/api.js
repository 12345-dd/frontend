import axios from "axios";

const BASE_URL = "https://blogbackend-nqpn.onrender.com/api";

export const getBlogs = () => axios.get(`${BASE_URL}/blogs`);
export const getBlog = (id) => axios.get(`${BASE_URL}/blogs/${id}`);
export const createBlog = (data) => axios.post(`${BASE_URL}/blogs`, data);
export const updateBlog = (id, data) => axios.put(`${BASE_URL}/blogs/${id}`, data);
export const deleteBlog = (id) => axios.delete(`${BASE_URL}/blogs/${id}`);
export const generatedAI = (data) => axios.post(`${BASE_URL}/ai-suggestions`, data);