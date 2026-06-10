import { jwtDecode } from 'jwt-decode';
const API_URL = "http://localhost:8082/api/auth/";

export const getCurrentUser = () => {
  const userStr = localStorage.getItem("user");
  try {
    return userStr ? JSON.parse(userStr) : null;
  } catch (e) {
    return null;
  }
};

export const login = async (username, password) => {
  const response = await fetch(API_URL + "signin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Invalid username or password");
  
  if (data.accessToken) {
    localStorage.setItem("user", JSON.stringify(data));
  }
  return data;
};

export const register = async (username, email, password) => {
  const response = await fetch(API_URL + "signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Registration failed");
  return data;
};

export const logout = async () => {
  const user = getCurrentUser();
  if (user && user.username) {
    try {
      await fetch(API_URL + "signout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: user.username, password: "" }),
      });
    } catch (error) {
      console.error("Logout cleanup failed:", error);
    }
  }
  localStorage.removeItem("user");
};

export const fetchProtectedData = async (url) => {
  console.log("Attempting to fetch from:", url); // ADD THIS LINE
  const user = getCurrentUser();
  
  if (!user || !user.accessToken) throw new Error("No token found");

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Authorization": "Bearer " + user.accessToken,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Server responded with:", errorText); // ADD THIS LINE
      throw new Error("Unauthorized access");
    }
    return response.text();
  } catch (err) {
    console.error("Fetch error details:", err); // ADD THIS LINE
    throw err;
  }
};
export const inspectToken = () => {
  const user = getCurrentUser();
  if (!user || !user.accessToken) return null;

  try {
    return jwtDecode(user.accessToken);
  } catch (error) {
    console.error("Failed to decode token:", error);
    return null;
  }
};