import { jwtDecode } from 'jwt-decode';

export const inspectToken = (token) => {
  try {
    return jwtDecode(token);
  } catch (error) {
    console.error("Token decoding failed", error);
    return null;
  }
};