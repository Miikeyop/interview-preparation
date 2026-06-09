import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getdetails } from "../services/auth.api";

const Protectedroute = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function checkUser() {
      try {
        const data = await getdetails();
        setUser(data.user);
      } catch (error) {
        console.log(error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    checkUser();

  }, []);

  if (loading) {
    return <h2>Checking login...</h2>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default Protectedroute;