import { lazy } from 'react';

const MainLayout = lazy(() => import("../layouts/MainLayout"));
const Dashboard = lazy(() =>import("../pages/dashboard/Dashboard"));
const Billing = lazy(() => import("../pages/billing/Billing"));

const adminRoutes = [
    {
        layout: MainLayout,
        children: [
            {
                path: '/dashboard',
                element: <Dashboard />
            },
            {
                path: '/billing',
                element: <Billing />
            }
        ]
    }
];

export default adminRoutes