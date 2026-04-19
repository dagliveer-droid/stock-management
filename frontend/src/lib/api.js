const API_BASE_URL = import.meta.env.VITE_API_URL || "https://stock-management-bus9.onrender.com";

const parseError = async (response) => {
  try {
    const payload = await response.json();
    return payload;
  } catch {
    return { message: "Request failed." };
  }
};

export const apiRequest = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    const errorPayload = await parseError(response);
    const error = new Error(errorPayload.message || "Request failed.");
    error.details = errorPayload.details || null;
    throw error;
  }

  return response.json();
};
