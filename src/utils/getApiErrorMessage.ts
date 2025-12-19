import { AxiosError } from "axios";

export const getApiErrorMessage = (error: unknown) => {
  if (error instanceof AxiosError) {
    switch (error.response?.status) {
      case 401:
        return "Invalid email or password";
      case 403:
        return "You are not allowed to login";
      case 500:
        return "Server error. Try again later";
      default:
        return error.response?.data?.message || "Something went wrong";
    }
  }

  return "Something went wrong";
};
