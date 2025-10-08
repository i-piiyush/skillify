import React from "react";

const Auth = () => {
  const handleGoogleLogin = () => {
    window.open("http://localhost:3000/api/auth/google", "_self");
  };
  return (
    <div>
      <button className="bg-black text-white text-sm px-3 py-1" onClick={handleGoogleLogin}>
        Login with google
      </button>
    </div>
  );
};

export default Auth;
