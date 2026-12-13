import React from 'react'
import { STATIC_IMAGE } from '../utils/staticFile'

export default function Navbar() {
    return (
        <>
            <aside className="sidebar-content">

                <div className="sidebar-brand">
                    <img src={STATIC_IMAGE.LOGO}/>
                </div>

                <nav className="sidebar-nav">
                    <a href="#" className="nav-link active"><i className="bi bi-speedometer2"></i>Dashboard</a>
                    <a href="#" className="nav-link"><i className="bi bi-cart"></i>Billing</a>
                    <a href="#" className="nav-link"><i className="bi bi-box-seam"></i>Products</a>
                    <a href="#" className="nav-link"><i className="bi bi-receipt"></i>Orders</a>
                    <a href="#" className="nav-link"><i className="bi bi-people"></i>Customers</a>
                    <a href="#" className="nav-link"><i className="bi bi-wallet2"></i>Bills & Receipts</a>
                    <a href="#" className="nav-link"><i className="bi bi-bar-chart"></i>Reports</a>
                    <a href="#" className="nav-link"><i className="bi bi-gear"></i>Settings</a>
                </nav>

            </aside>
        </>
    )
}
