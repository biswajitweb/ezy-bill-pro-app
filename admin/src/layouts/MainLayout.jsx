
import React from 'react'
import Header from '../components/Header'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Outlet } from 'react-router-dom'

export default function MainLayout() {
    return (
        <div className="admin-layout small-sidebar">
            <Navbar />
            <Header />

            <main className="main-content">
                <Outlet />
            </main>
            <Footer/>
        </div>
    )
}
