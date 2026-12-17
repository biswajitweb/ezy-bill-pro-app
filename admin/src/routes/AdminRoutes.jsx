import { lazy } from 'react';

const MainLayout = lazy(() => import("../layouts/MainLayout"));
const Dashboard = lazy(() =>import("../pages/dashboard/Dashboard"));
const Billing = lazy(() => import("../pages/billing/Billing"));
const Products = lazy(()=>import("../pages/products/Products"));
const Orders = lazy(()=>import("../pages/orders/Orders"));
const Customers = lazy(()=>import("../pages/customers/Customers"));
const Bills = lazy(()=>import("../pages/bills/Bills"));
const Reports = lazy(()=>import("../pages/reports/Reports"));
const Settings = lazy(()=>import("../pages/settings/Settings"));
const AddProduct = lazy(()=>import("../pages/products/AddProduct"));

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
            },
            {
                path: '/products',
                element: <Products />
            },
            {
                path: '/orders',
                element: <Orders />
            },
            {
                path: '/customers',
                element: <Customers />
            },
            {
                path: '/bills',
                element: <Bills />
            },
            {
                path: '/reports',
                element: <Reports />
            },
            {
                path: '/settings',
                element: <Settings />
            },
            {
                path :"/products/add",
                element : <AddProduct/>
            }
        ]
    }
];

export default adminRoutes