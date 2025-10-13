import { useMutation } from "@tanstack/react-query";
import axios from "axios";

const BASE_URL = import.meta.env.VITE_BACKEND_URL;

const generateVideo = async (id) => {
  if (!id) throw new Error("Roadmap ID is required");

  const res = await axios.post(
    `${BASE_URL}/youtube/${id}`,
    {}, // POST body if needed
    {
      withCredentials: true, // agar auth cookies/tokens use ho rahe hain
    }
  );

  return res.data;
};

export const useGenerateVideo = () => {
  return useMutation((id) => generateVideo(id), {
    onSuccess: (data) => {
      console.log("Video generated:", data);
    },
    onError: (error) => {
      console.error("Error generating video:", error);
    },
  });
};
