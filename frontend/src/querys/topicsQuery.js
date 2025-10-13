import { useMutation, useQuery } from "@tanstack/react-query";
import axiosInstance from "../utils/axios";
import { queryClient } from "../main";

export const useGenerateVideo = () => {
  return useMutation({
    mutationFn: async (id) => {
      const res = await axiosInstance.post(
        `/youtube/${id}`,
        {},
        { withCredentials: true, timeout: 60000 } // 60 seconds
      );
      return res.data;
    },
  });
};
