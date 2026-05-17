import axios from "axios";

const FALLBACK_BASE_URL = "http://localhost:8080";
const DEFAULT_REQUEST_TIMEOUT = 30000;
const CHAT_REQUEST_TIMEOUT = 120000;

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || FALLBACK_BASE_URL,
  timeout: DEFAULT_REQUEST_TIMEOUT,
});

export function getErrorMessage(error, fallbackMessage = "Something went wrong.") {
  if (axios.isAxiosError(error)) {
    if (error.response?.data?.message) {
      return error.response.data.message;
    }

    if (typeof error.response?.data === "string") {
      return error.response.data;
    }

    if (error.code === "ECONNABORTED") {
      return "The request timed out. Please try again.";
    }

    if (!error.response) {
      return "Connection problem. Please try again in a moment.";
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallbackMessage;
}

api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(new Error(getErrorMessage(error))),
);

export async function uploadDocument(file, onUploadProgress) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post("/api/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
    onUploadProgress,
  });

  return response.data;
}

export async function askQuestion(payload) {
  const response = await api.post("/api/ask", payload, {
    timeout: CHAT_REQUEST_TIMEOUT,
  });
  return response.data;
}
