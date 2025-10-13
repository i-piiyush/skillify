import React from "react";
import { useNavigate } from "react-router-dom";
import { useUser, useLogoutMutation } from "../querys/authQuery";

const Navbar = () => {
  const navigate = useNavigate();
  const { data: user } = useUser();
  const logoutMutation = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync(); // 🚀 logout API call
      navigate("/google"); // redirect to login page (or home)
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="w-full bg-white/70 backdrop-blur-md shadow-md flex justify-between items-center px-8 py-4 border-b border-gray-200">
      {/* Left: Logo */}
      <h1
        className="text-2xl font-bold text-green-500 cursor-pointer tracking-tight"
        onClick={() => navigate("/")}
      >
        skillify<span className="text-black">.</span>
      </h1>

      {/* Right: User Info + Logout */}
      <div className="flex items-center gap-4">
        {user && (
          <>
            <div className="flex items-center gap-2 bg-green-100 px-3 py-1.5 rounded-full">
              <span className="font-medium text-gray-800">
                {user.name?.split(" ")[0]}
              </span>
            </div>
            <button
              onClick={handleLogout}
              disabled={logoutMutation.isPending}
              className="bg-red-500 text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-red-600 active:scale-95 transition-all"
            >
              {logoutMutation.isPending ? "Logging out..." : "Logout"}
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
