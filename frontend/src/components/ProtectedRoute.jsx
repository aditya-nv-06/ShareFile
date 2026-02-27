import { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Usercontext } from '../UserProvider';

const ProtectedRoute = ({ children }) => {
    const { user } = useContext(Usercontext);
    const location = useLocation();

    if (!user || user.trim() === '') {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
};

export default ProtectedRoute;
