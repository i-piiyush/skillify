import { useMutation, useQuery } from "@tanstack/react-query";
import axiosInstance from "../utils/axios";
import { queryClient } from "../main";

// ✅ Fetch current user
export const useUser = () => {
  return useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      const res = await axiosInstance.get("/auth/login/success", {
        withCredentials: true, // ✅ very important for cookies / session
      });
      // console.log("Fetched user:", res.data);
      return res.data.user; // 👈 backend should return { user: {...} }
    },
    retry: false,
  });
};

// ✅ Logout user
export const useLogoutMutation = () => {
  return useMutation({
    mutationFn: async () => {
      await axiosInstance.post("/auth/logout", {}, { withCredentials: true });
    },
    onSuccess: () => {
      queryClient.removeQueries(["user"]);
      // console.log("✅ Logged out successfully");
    },
    onError: (error) => {
      console.error("❌ Logout failed:", error.response?.data || error.message);
    },
  });
};

// ✅ Update user with preferences (language, domains, level)
export const useUpdateUserWithRoadmapMutation = () => {
  return useMutation({
    mutationFn: async (preferences) => {
      // preferences = { language, domains, level }
      const res = await axiosInstance.put("/auth/update", preferences, {
        withCredentials: true,
      });
      return res.data.user;
    },
    onSuccess: (updatedUser) => {
      // console.log("✅ User updated:", updatedUser);
      queryClient.setQueryData(["user"], updatedUser);
    },
    onError: (error) => {
      console.error(
        "❌ Error updating user preferences:",
        error.response?.data || error.message
      );
    },
  });
};
