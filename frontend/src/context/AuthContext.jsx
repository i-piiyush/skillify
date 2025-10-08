import { createContext, useEffect, useState, useContext } from "react"; // add useContext
import getUser from "../api/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => { // fix prop name
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getUser()
        console.log(data.user);
        setUser(data.user)
        
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser()
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);