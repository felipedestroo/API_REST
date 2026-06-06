import axios from "axios";

const apiUrl = import.meta.env.VITE_API_URL;

if (!apiUrl) {
  throw new Error(
    "A variável VITE_API_URL não foi definida. Configure o arquivo .env do frontend.",
  );
}

const api = axios.create({
  baseURL: apiUrl.replace(/\/$/, ""),
  headers: {
    Accept: "application/json",
  },
});

export default api;
