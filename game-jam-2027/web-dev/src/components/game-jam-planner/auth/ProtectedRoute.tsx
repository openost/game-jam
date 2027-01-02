import { Navigate, Outlet } from 'react-router';
import { useUser } from '@/context/userContext';
import { RouteUrls } from '@/routeUrls';

export function ProtectedRoute() {
    const { user } = useUser();

    if (!user) {
        return <Navigate to={RouteUrls.LOGIN} replace />;
    }

    return <Outlet />;
}
