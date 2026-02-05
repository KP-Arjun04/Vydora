import { Navigate } from 'react-router-dom';

const AdminRoute = ({ children }) => {
  const token = sessionStorage.getItem('token');
  const role = sessionStorage.getItem('role');

  if (!token || role !== 'ADMIN') {
    return <Navigate to="/signin" />;
  }

  return children;
};

export default AdminRoute;
