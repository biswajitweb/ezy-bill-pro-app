import React from 'react'
import { Route, Routes } from 'react-router-dom'
import NotFound from '../pages/notfound/NotFound'
import Login from '../pages/login/Login'
import adminRoutes from './AdminRoutes'


export default function AppRoutes() {
    return (
        <>
            <Routes>
                {/* Default URL */}
                <Route path='/' element={<Login/>} />
                {/* Admin Login */}
                <Route path='/admin-login' element={<Login/>}/>
                {/* Admin Routes */}
                {
                    adminRoutes.map((group, index)=>{
                        const Layout = group.layout;
                        return(
                            <Route key={index} element={<Layout />}>
                                {group.children.map((route) => (
                                    <Route
                                        key={route.path}
                                        path={route.path}
                                        element={route.element}
                                    />
                                ))}
                                {/* Admin Layout 404 */}
                                <Route path='*' element={<NotFound />} />
                            </Route>
                        )
                    })
                }
                
            </Routes>
            
        </>
    )
}
