import React from 'react'
import { Route, Routes } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Dashboard from '../pages/dashboard/Dashboard'
import NotFound from '../pages/notfound/NotFound'
import Login from '../pages/login/Login'

export default function AppRoutes() {
    return (
        <>
            <Routes>
                {/* Default URL */}
                <Route path='/' element={<Login/>} />
                {/* Admin Login */}
                <Route path='/admin-login' element={<Login/>}/>
                {/* Admin Dashboard */}
                <Route element={<MainLayout/>}>
                    <Route path='/dashboard' element={<Dashboard/>}/>
                </Route>
                {/* 404 Not Found Route */}
                <Route path='*' element={<NotFound/>} />
            </Routes>
            
        </>
    )
}
