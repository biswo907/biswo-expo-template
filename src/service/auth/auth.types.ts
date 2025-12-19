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

export interface UserProfile {
  userId: string;
  email: string;
  name: string;
}
