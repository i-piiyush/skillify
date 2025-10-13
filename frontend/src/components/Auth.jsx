import React from "react";
import { FaGoogle } from "react-icons/fa";
import login from "../../public/login.png";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const handleGoogleLogin = () => {
    window.open("http://localhost:3000/api/auth/google", "_self");
  };

  const navigate = useNavigate();
  return (
    <>
      <div className="bg-gradient-to-tr from-white via-green-200">
        <div className="  w-full flex  justify-between items-center  py-4 px-9">
          <h1 className="tracking-tight text-3xl font-bold ">skillify.</h1>
          <p className="opacity-70 text-sm md:text-base">
            dont have an account?{" "}
            <b
              className="cursor-pointer"
              onClick={() => {
                navigate("/login");
              }}
            >
              Signup
            </b>
          </p>
        </div>
        <div className=" flex flex-col md:flex-row justify-center px-10 items-center w-full h-[90vh] overflow-auto px-">
          <div className="md:w-[40%]  h-full flex justify-center items-center">
            <img src={login} alt="" />
          </div>
          <div className=" mdw-[40%] h-full flex justify-center md:gap-10 gap-5 flex-col items-center">
            <h1 className="text-4xl w-full font-bold tracking-tight ">
              Welcome back
            </h1>
            <button
              className="bg-black px-8 py-3 cursor-pointer flex gap-3 items-center  text-white text-sm rounded-md "
              onClick={handleGoogleLogin}
            >
              <FaGoogle />
              Login with google
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Auth;
