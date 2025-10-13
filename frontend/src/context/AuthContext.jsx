import { createContext, useContext } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import getUser from "../api/auth"; // your API to fetch user
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const queryClient = useQueryClient();

  // 🟢 Fetch User (runs automatically)
  const { data, isLoading, isError } = useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      const res = await getUser(); // should call /api/auth/login/success
      return res.user;
    },
    retry: false,
  });

  // 🔴 Logout mutation
  const logoutMutation = useMutation({
    mutationFn: async () => {
      await axios.post(
        "http://localhost:3000/api/auth/logout",
        {},
        { withCredentials: true }
      );
    },
    onSuccess: () => {
      queryClient.removeQueries(["user"]);
    },
  });

  // 🟣 Update preferences mutation
  const updatePreferenceMutation = useMutation({
    mutationFn: async (preferences) => {
      const res = await axios.put(
        "http://localhost:3000/api/auth/update",
        preferences,
        { withCredentials: true }
      );
      return res.data.user;
    },
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(["user"], updatedUser);
    },
  });

  return (
    <AuthContext.Provider
      value={{
        user: data,
        loading: isLoading,
        error: isError,
        logout: logoutMutation.mutate,
        updatePreferences: updatePreferenceMutation.mutate,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
