import http from "../api/http";
import { LoginPayload, LoginResponse, UserProfile } from "./auth.types";

// 🔐 Login
export const loginApi = async (
  payload: LoginPayload
): Promise<LoginResponse> => {
  const { data } = await http.post("/users/login", payload);
  return data;
};

// 👤 Get profile (protected)
export const getProfile = async (): Promise<UserProfile> => {
  const { data } = await http.get("/users/profile");
  return data;
};
