import { getAllDoctors, getAllUsers, getUserInfo } from "@/api/userApi";

import { createContext, useEffect, useState } from "react";

export const userContext = createContext();

const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [allUsers, setAllUsers] = useState([]);
  const [allDoctors, setAllDoctors] = useState([]);

  const [loading, setLoading] = useState(false);

  const fetchUser = async () => {
    const res = await getUserInfo();
    setUser(res.data.user);
  };

  const fetchAllUsers = async () => {
    const res = await getAllUsers();
    setAllUsers(res.data.users);
  };

  const fetchAllDoctors = async () => {
    const res = await getAllDoctors();
    setAllDoctors(res.data.doctors);
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }
    fetchUser();
  }, []);

  return (
    <userContext.Provider
      value={{
        user,
        fetchUser,
        setUser,
        allUsers,
        allDoctors,
        fetchAllUsers,
        fetchAllDoctors,
        loading,
      }}
    >
      {children}
    </userContext.Provider>
  );
};

export default UserProvider;
