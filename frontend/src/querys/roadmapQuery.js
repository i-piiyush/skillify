import { useMutation, useQuery } from "@tanstack/react-query";
import axiosInstance from "../utils/axios";
import { queryClient } from "../main";

export const useCreateRoadmapMutation = () => {
  return useMutation({
    mutationFn: async () => {
      const res = await axiosInstance.post(
        "/roadmap",
        {},
        { withCredentials: true, timeout: 60000 } // 60 seconds
      );
      return res.data;
    },
  });
};

export const useGetRoadmap = () => {
  return useQuery({
    queryKey: ["roadmap"],
    queryFn: async () => {
      const res = await axiosInstance.get("/roadmap/fetch", {
        withCredentials: true, // ✅ very important for cookies / session
      });
      console.log(res);

      // console.log("Fetched user:", res.data);
      return res.data.roadmap; // 👈 backend should return { user: {...} }
    },
    retry: false,
  });
};
