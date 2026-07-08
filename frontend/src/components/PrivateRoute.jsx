import { Navigate } from "react-router-dom";
import { getToken } from "../utils/storage";

const PrivateRoute = ({ children }) => {
  const token = getToken();

  if (!token) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PrivateRoute;