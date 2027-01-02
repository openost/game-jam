import { Navigate, Outlet } from 'react-router';
import { useUser } from '@/context/userContext';
import { RouteUrls } from '@/routeUrls';

export function GuestRoute() {
    const { user } = useUser();

    if (user) {
        return <Navigate to={RouteUrls.HOME} replace />;
    }

    return <Outlet />;
}
