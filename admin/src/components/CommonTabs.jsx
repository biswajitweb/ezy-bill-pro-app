import React from 'react'

export default function CommonTabs({
    tabs = [],
    activeTab,
    onChange,
    className = "mb-3",
}) {
    return (
        <>
            <ul className={`nav apple-nav ${className}`}>
                {tabs.map((tab) => (
                    <li className="nav-item" key={tab.id}>
                        <button
                            type="button"
                            className={`nav-link ${tab.id === activeTab ? "active" : ""}`}
                            onClick={() => onChange(tab.id)}
                            disabled={tab.id === activeTab}
                        >
                            {tab.label}
                        </button>
                    </li>
                ))}
                
            </ul>
        </>
    )
}
