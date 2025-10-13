import { useMutation, useQuery } from "@tanstack/react-query";
import axiosInstance from "../utils/axios";
import { queryClient } from "../main";

// ✅ Fetch current user
export const useUser = () => {
  return useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      const res = await axiosInstance.get("/auth/login/success");
      console.log(res);

      return res.data.user; // 👈 backend should return { user: {...} }
    },
    retry: false,
  });
};

// ✅ Logout user
export const useLogoutMutation = () => {
  return useMutation({
    mutationFn: async () => {
      await axiosInstance.post("/auth/logout");
    },
    onSuccess: () => {
      queryClient.removeQueries(["user"]);
    },
  });
};
