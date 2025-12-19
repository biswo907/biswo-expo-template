import { useAuth } from "@/src/contexts/AuthContext";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { getProfile, loginApi } from "./auth.api";

// 🔐 Login Mutation
export const useLoginMutation = () => {
  const queryClient = useQueryClient();
  const { login } = useAuth();
  return useMutation({
    mutationFn: loginApi,

    onSuccess: async (data) => {
      console.log("DATA", data);

      //   const userData = {
      //     email: "biswo@gmail.com",
      //     userId: "user_id_001",
      //     role: "storemanager"
      //   };
      //   const token = "This is My Token @Biswo";
      const token = data?.data?.token || "";

      const userData = {
        email: data?.data?.user?.email || "",
        userId: data?.data?.user?._id || "",
        role: "storemanager"
      };
      await login(userData, token);

      // ✅ Refresh profile after login
      queryClient.invalidateQueries({ queryKey: ["auth", "profile"] });
    },

    onError: (error) => {
      const message =
        error instanceof AxiosError
          ? (error.response?.data as any)?.message || "Login failed"
          : "Login failed";

      console.log("Login Error:", message);
    }
  });
};

// 👤 Profile Query
export const useProfileQuery = () => {
  return useQuery({
    queryKey: ["auth", "profile"],
    queryFn: getProfile,
    staleTime: 5 * 60 * 1000,
    retry: false // optional: avoid retry on 401
  });
};
