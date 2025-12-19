import api from "../api/axiox";

// =========================
// INTERFACES
// =========================
// --- LOGIN ---
export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  userId: string;
  email: string;
  name: string;
}

// =========================
// AUTH APIs
// =========================

// --- LOGIN USER ---
export const loginUserApi = async (payload: LoginPayload) => {
  const res = await api.post<LoginResponse>("/users/login", payload);
  return res.data;
};
