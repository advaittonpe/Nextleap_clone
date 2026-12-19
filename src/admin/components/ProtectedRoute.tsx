
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    let isMounted = true;

    const checkSession = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/auth/me",
          {
            method: "GET",
            credentials: "include",
          }
        );

        if (isMounted) {
          setAuthenticated(response.ok);
        }
      } catch {
        if (isMounted) {
          setAuthenticated(false);
        }
      }
    };

    checkSession();

    return () => {
      isMounted = false;
    };
  }, []);

  if (authenticated === null) {
    return <div className="admin-loading">Checking admin session...</div>;
  }

  return authenticated ? (
    <Outlet />
  ) : (
    <Navigate to="/admin/login" replace />
  );
};

export default ProtectedRoute;
