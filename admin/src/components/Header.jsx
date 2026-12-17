import React, { lazy, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom';
import Navbar from "./Navbar";
import adminMenu from '../config/adminMenu';


export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const location = useLocation();
    const pathName =  location?.pathname;
    /** Get mmenu title from path name */
    const menuTitle = adminMenu.find( 
        item => item.path === pathName 
        || pathName.startsWith(`${item.path}/`))?.title || "Dashboard";
    useEffect(()=>{
        const handleClickOutside = (event) => {
            if (dropdownRef.current &&!dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);
    
    return (
        <>
            <header className="header-content">
                <div className='header-left'>
                    {menuTitle}
                </div>
                <div className='header-right d-flex align-items-center'>
                    <button className='btn btn-light btn-light-dark'>
                        <i class="bi bi-moon"></i>
                        <i class="bi bi-sun"></i>
                    </button>
                    <div className="k-my-account dropdown" ref={dropdownRef}>
                        <button 
                            className="k-user-btn" 
                            type="button"
                            onClick={() => setIsOpen(prev => !prev)}
                            aria-expanded={isOpen}
                            >
                            <span className="k-avatar">BS</span>
                            <span className="k-user-meta">
                                <span className="k-user-name">Bivaan Sahu</span>
                                <span className="k-user-role">Damana Shop</span>
                            </span>
                            
                            <i className={`bi bi-chevron-${isOpen ? 'up' : 'down'}`}></i>
                        </button>
                        <div className={`k-dropdown ${isOpen ?  'is-open' : ''}  `}>
                            <div className="k-user">
                                <span className="k-avatar">BS</span>
                                <span className="k-user-meta">
                                    <span className="k-user-name">Bivaan Sahu</span>
                                    <span className="k-user-role">Damana Shop</span>
                                </span>
                            </div>
                            <div className="k-dropdown-menu">
                                <a className="k-menu-item" href="#"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg><span className="flex-1">My profile</span></a>
                                <a className="k-menu-item" href="#"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-settings" aria-hidden="true"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"></path><circle cx="12" cy="12" r="3"></circle></svg><span className="flex-1">Business Profile</span></a>
                                <a className="k-menu-item" href="#"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-credit-card" aria-hidden="true"><rect width="20" height="14" x="2" y="5" rx="2"></rect><line x1="2" x2="22" y1="10" y2="10"></line><path d="M6 14h2"></path></svg><span className="flex-1">Account Settings</span></a>
                                <a className="k-menu-item" href="#"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-life-buoy" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m4.93 4.93 4.24 4.24"></path><path d="m14.83 9.17 4.24-4.24"></path><path d="m14.83 14.83 4.24 4.24"></path><path d="m9.17 14.83-4.24 4.24"></path><circle cx="12" cy="12" r="4"></circle></svg><span className="flex-1">Change Password</span></a>
                                <a className="k-menu-item" href="#"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-lock" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg><span className="flex-1">Help & Support</span></a>
                                <div className="k-menu-sep"></div>
                                <a className="k-menu-item" role="menuitem" href="#"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-lock" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg><span>Sign out</span></a>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
            <Navbar/>
                
            
        </>
    )
}
