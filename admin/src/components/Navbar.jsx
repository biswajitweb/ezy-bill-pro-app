import React from 'react'
import { STATIC_IMAGE } from '../utils/staticFile'
import { NavLink } from 'react-router-dom'
import adminMenu from '../config/adminMenu'

export default function Navbar() {
    return (
        <>
            <aside className="sidebar-content">

                <div className="sidebar-brand">
                    <img src={STATIC_IMAGE.LOGO}/>
                </div>

                <nav className="sidebar-nav">
                    {
                        adminMenu.map((menu)=>{
                            return(
                                <>
                                    <NavLink
                                        key={menu.path}
                                        to={menu.path}
                                        className={({ isActive }) =>
                                            `nav-link ${isActive ? 'active' : ''}`
                                        }
                                    >
                                        <i className={`bi ${menu.icon}`}></i>
                                        <span>{menu.title}</span>
                                    </NavLink>
                                </>
                            )
                        })
                    }
                </nav>

                <div className='user-acount'>
                    <div className='user-pic'>
                        BS
                    </div>
                    <div className='user-info'>
                        <div className='user-name'>Bivaan Sahu</div>
                        <div className='user-plan'>Damana Shop</div>
                    </div>
                </div>

            </aside>
        </>
    )
}
