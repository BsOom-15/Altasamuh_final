import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL; // رابط الـ backend كامل

const API = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export const getExhibitions = (params) => API.get("/api/exhibitions", { params });
export const getRandomExhibitions = (limit = 3) =>
  API.get("api/exhibitions/random", { params: { limit } });
export const getArtists = (params) => API.get("/api/artists", { params });
export const getArtworks = (params) => API.get("/api/artworks", { params });
export const getOpeningNight = (params) => API.get("/api/opening-night", { params });


export default API;
