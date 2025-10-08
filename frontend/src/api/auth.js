import axiosInstance from "./axiosInstance";

const getUser = async () => {
  try {
    const res = await axiosInstance.get("/auth/login/success");
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export default getUser;
