import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUser, logout } from '../auth/authService'
import pnbLogo from '../assets/pnb-logo.png'
import '../css/TransactionReports.css'
import '../css/Dashboard.css'

const menuItems = [
    {
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
            </svg>
        ),
        label: 'Dashboard'
    },
    {
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
            </svg>
        ),
        label: 'Transaction Reports'
    },
    {
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
            </svg>
        ),
        label: 'QR Details'
    },
    {
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
        ),
        label: 'Language Update'
    },
    {
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
        ),
        label: 'Help & Support'
    },
]

function TransactionReports() {
    const [user, setUser] = useState(null)
    const [activeMenu, setActiveMenu] = useState('Transaction Reports')
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false)
    const [isProfileOverlayOpen, setIsProfileOverlayOpen] = useState(false)

    // Filters logic
    const [selectedFilter, setSelectedFilter] = useState('Today')
    const [monthlyOption, setMonthlyOption] = useState("Last 3 Month's Report")
    const [isMonthlyDropdownOpen, setIsMonthlyDropdownOpen] = useState(false)

    const navigate = useNavigate()

    useEffect(() => {
        const u = getUser()
        if (!u) {
            navigate('/')
        } else {
            setUser(u)
        }
    }, [navigate])

    // Close dropdowns on outside click
    useEffect(() => {
        const handleClickOutside = () => {
            setIsProfileDropdownOpen(false)
            setIsMonthlyDropdownOpen(false)
        }
        document.addEventListener('click', handleClickOutside)
        return () => document.removeEventListener('click', handleClickOutside)
    }, [])

    if (!user) return (
        <div style={{ padding: '80px', textAlign: 'center', color: '#A20E37' }}>
            <h2>Loading...</h2>
        </div>
    )

    return (
        <div className="dashboard-wrapper">
            {/* SIDEBAR */}
            <div className="sidebar">
                <div className="sidebar-logo">
                    <img src={pnbLogo} alt="PNB" />
                </div>
                <nav className="sidebar-nav">
                    {menuItems.map(item => (
                        <div
                            key={item.label}
                            className={`sidebar-item ${activeMenu === item.label ? 'active' : ''}`}
                            onClick={() => {
                                setActiveMenu(item.label);
                                if (item.label === 'Transaction Reports') navigate('/transaction-reports');
                                else if (item.label === 'Dashboard') navigate('/dashboard');
                                else if (item.label === 'QR Details') navigate('/qr-details');
                            }}
                        >
                            <span className="sidebar-icon">{item.icon}</span>
                            <span>{item.label}</span>
                        </div>
                    ))}
                </nav>
            </div>

            {/* MAIN CONTENT */}
            <div className="main-content">
                {/* TOP NAVBAR */}
                <div className="top-navbar">
                    <div className="toggle-menu">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="4" y1="7" x2="20" y2="7" />
                            <line x1="4" y1="12" x2="14" y2="12" />
                            <line x1="4" y1="17" x2="20" y2="17" />
                        </svg>
                    </div>
                    <div
                        className="navbar-user"
                        onClick={(e) => { e.stopPropagation(); setIsProfileDropdownOpen(!isProfileDropdownOpen); }}
                    >
                        <img
                            src="https://avatar.iran.liara.run/public/boy"
                            alt="Avatar"
                            className="user-img-avatar"
                        />
                        <span className="user-name">{user?.name || user?.preferred_username || 'User'}</span>
                        {isProfileDropdownOpen && (
                            <div className="custom-dropdown-menu dropdown-right">
                                <div className="dropdown-item" onClick={(e) => { e.stopPropagation(); setIsProfileOverlayOpen(true); setIsProfileDropdownOpen(false); }}>View Profile</div>
                                <div className="dropdown-item logout-item" onClick={logout}>Logout</div>
                            </div>
                        )}
                    </div>
                </div>

                {/* PAGE CONTENT */}
                <div className="page-content reporting-page">
                    <h2 className="page-title">Transaction Reports</h2>

                    {/* Filter Card */}
                    <div className="tr-filter-card">
                        <div className="tr-filter-title">Select a Report Filter</div>
                        <div className="tr-radio-group">
                            <label className="tr-radio-label" onClick={() => setSelectedFilter('Today')}>
                                <div className={`dropdown-radio ${selectedFilter === 'Today' ? 'selected' : ''}`}>
                                    {selectedFilter === 'Today' && <div className="dropdown-radio-inner" />}
                                </div>
                                Today
                            </label>
                            <label className="tr-radio-label" onClick={() => setSelectedFilter('Monthly')}>
                                <div className={`dropdown-radio ${selectedFilter === 'Monthly' ? 'selected' : ''}`}>
                                    {selectedFilter === 'Monthly' && <div className="dropdown-radio-inner" />}
                                </div>
                                Monthly
                            </label>
                            <label className="tr-radio-label" onClick={() => setSelectedFilter('Custom Range')}>
                                <div className={`dropdown-radio ${selectedFilter === 'Custom Range' ? 'selected' : ''}`}>
                                    {selectedFilter === 'Custom Range' && <div className="dropdown-radio-inner" />}
                                </div>
                                Custom Range
                            </label>
                        </div>

                        {/* Filter Sub-panels */}
                        {selectedFilter === 'Monthly' && (
                            <div className="tr-filter-sub">
                                <div className="tr-sub-field">
                                    <label>Monthly</label>
                                    <div className="tr-custom-select" onClick={(e) => { e.stopPropagation(); setIsMonthlyDropdownOpen(!isMonthlyDropdownOpen); }}>
                                        {monthlyOption}
                                        <span className="tr-select-arrow">▼</span>
                                        {isMonthlyDropdownOpen && (
                                            <div className="tr-select-dropdown">
                                                {["Last Month's Report", "Last 3 month's Report", "Last 6 month's Report", "Last 12 month's Report"].map(opt => (
                                                    <div
                                                        key={opt}
                                                        className={`tr-select-item ${monthlyOption === opt ? 'active' : ''}`}
                                                        onClick={(e) => { e.stopPropagation(); setMonthlyOption(opt); setIsMonthlyDropdownOpen(false); }}
                                                    >
                                                        {opt}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <button className="tr-submit-btn">Submit</button>
                            </div>
                        )}

                        {selectedFilter === 'Custom Range' && (
                            <div className="tr-filter-sub">
                                <div className="tr-sub-field">
                                    <label>Start Date</label>
                                    <div className="tr-date-input-wrapper">
                                        <input type="text" placeholder="DD/MM/YYYY" className="tr-date-input" />
                                        <svg className="calendar-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                    </div>
                                </div>
                                <div className="tr-sub-field">
                                    <label>End Date</label>
                                    <div className="tr-date-input-wrapper">
                                        <input type="text" placeholder="DD/MM/YYYY" className="tr-date-input" />
                                        <svg className="calendar-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                    </div>
                                </div>
                                <button className="tr-submit-btn">Submit</button>
                            </div>
                        )}
                    </div>

                    {/* Table Card */}
                    <div className="tr-table-card">
                        <div className="tr-table-header">
                            <div className="tr-search-box">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="11" cy="11" r="8"></circle>
                                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                                </svg>
                                <input type="text" placeholder="Search here..." className="tr-search-input" />
                            </div>
                            <button className="tr-btn-download">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                    <polyline points="7 10 12 15 17 10"></polyline>
                                    <line x1="12" y1="15" x2="12" y2="3"></line>
                                </svg>
                                Download
                            </button>
                        </div>

                        <div className="tr-table-wrapper">
                            <table className="tr-table">
                                <thead>
                                    <tr>
                                        <th>S. No. <span className="sort-arrows">↕</span></th>
                                        <th>Transaction ID <span className="sort-arrows">↕</span></th>
                                        <th>RRN Number <span className="sort-arrows">↕</span></th>
                                        <th>Amount <span className="sort-arrows">↕</span></th>
                                        <th>Date <span className="sort-arrows">↕</span></th>
                                        <th>Status <span className="sort-arrows">↕</span></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[1, 2, 3, 4].map(num => (
                                        <tr key={num}>
                                            <td>{num}</td>
                                            <td>703118109867</td>
                                            <td>703118109867</td>
                                            <td>10,000</td>
                                            <td>24/02/2026, 12:23 PM</td>
                                            <td><span className="status-badge success">Received</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="tr-pagination">
                            <div className="tr-page-left">
                                <span>Row per page <select className="tr-page-select"><option>10</option></select></span>
                                <span>Go to <input type="text" className="tr-goto-input" defaultValue="9" /></span>
                            </div>
                            <div className="tr-page-right">
                                <button className="tr-page-btn">{'<'}</button>
                                <button className="tr-page-btn">1</button>
                                <span className="tr-page-dots">...</span>
                                <button className="tr-page-btn">4</button>
                                <button className="tr-page-btn">5</button>
                                <button className="tr-page-btn active">6</button>
                                <button className="tr-page-btn">7</button>
                                <button className="tr-page-btn">8</button>
                                <span className="tr-page-dots">...</span>
                                <button className="tr-page-btn">50</button>
                                <button className="tr-page-btn">{'>'}</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* PROFILE MODAL (Reused) */}
            {isProfileOverlayOpen && (
                <div className="profile-overlay-bg" onClick={() => setIsProfileOverlayOpen(false)}>
                    <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="profile-panel-header">
                            <h3>View Profile Details</h3>
                        </div>
                        <div className="profile-panel-content">
                            <div className="profile-card">
                                <div className="profile-card-title">Basic Information</div>
                                <div className="profile-card-body">
                                    <div className="profile-row">
                                        <span className="profile-label">Name</span>
                                        <span className="profile-val">{user?.name || user?.preferred_username || 'Stebin Ben'}</span>
                                    </div>
                                    <div className="profile-row">
                                        <span className="profile-label">Phone</span>
                                        <span className="profile-val">+91 9398239231</span>
                                    </div>
                                </div>
                            </div>
                            <div className="profile-card">
                                <div className="profile-card-title">Device Information</div>
                                <div className="profile-card-body">
                                    <div className="profile-row"><span className="profile-label">Device Serial Number</span><span className="profile-val">456954659876857</span></div>
                                    <div className="profile-row"><span className="profile-label">Linked Account Number</span><span className="profile-val">XXXXXX6857</span></div>
                                    <div className="profile-row"><span className="profile-label">UPI ID</span><span className="profile-val">rudransh.panigrahi@pnb</span></div>
                                </div>
                            </div>
                        </div>
                        <div className="profile-panel-footer">
                            <button className="btn-close-profile" onClick={() => setIsProfileOverlayOpen(false)}>Close</button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    )
}

export default TransactionReports
