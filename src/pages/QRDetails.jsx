import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUser, logout } from '../auth/authService'
import pnbLogo from '../assets/pnb-logo.png'
import '../css/Dashboard.css'
import '../css/TransactionReports.css'
import '../css/QRDetails.css'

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

function QRDetails() {
    const [user, setUser] = useState(null)
    const [activeMenu, setActiveMenu] = useState('QR Details')
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false)
    const [isProfileOverlayOpen, setIsProfileOverlayOpen] = useState(false)
    
    // QR logical state
    const [qrType, setQrType] = useState('Static')
    const [amountInput, setAmountInput] = useState('')
    const [generatedAmount, setGeneratedAmount] = useState(null)
    const [timeLeft, setTimeLeft] = useState(15)
    const [isPaymentSuccessModalOpen, setIsPaymentSuccessModalOpen] = useState(false)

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
        }
        document.addEventListener('click', handleClickOutside)
        return () => document.removeEventListener('click', handleClickOutside)
    }, [])

    // 15 seconds timer
    useEffect(() => {
        let interval;
        if (qrType === 'Dynamic' && generatedAmount) {
            setTimeLeft(15);
            interval = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        clearInterval(interval);
                        setIsPaymentSuccessModalOpen(true);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [qrType, generatedAmount]);

    if (!user) return (
        <div style={{ padding: '80px', textAlign: 'center', color: '#A20E37' }}>
            <h2>Loading...</h2>
        </div>
    )

    const handleGenerateQR = () => {
        if (amountInput) {
            setGeneratedAmount(amountInput)
        }
    }

    const displayTime = `0:${timeLeft.toString().padStart(2, '0')}`


    const isDisplayVisible = qrType === 'Static' || (qrType === 'Dynamic' && generatedAmount)

    const upiId = "9952785870m@pnb"
    const merchantName = "MYMUBI FOOD COURT"
    const baseUpiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(merchantName)}`
    
    // Create valid UPI Link based on if amount is present
    const upiLink = qrType === 'Dynamic' && generatedAmount 
        ? `${baseUpiLink}&am=${generatedAmount}` 
        : baseUpiLink

    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiLink)}&margin=10`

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
                    <h2 className="page-title">QR Details</h2>

                    {/* Filter Card */}
                    <div className="qr-filter-card">
                        <div className="qr-filter-title">Select The Type of QR</div>
                        <div className="tr-radio-group">
                            <label className="tr-radio-label" onClick={() => { setQrType('Static'); setGeneratedAmount(null); setAmountInput(''); setIsPaymentSuccessModalOpen(false); }}>
                                <div className={`dropdown-radio ${qrType === 'Static' ? 'selected' : ''}`}>
                                    {qrType === 'Static' && <div className="dropdown-radio-inner" />}
                                </div>
                                Static
                            </label>
                            <label className="tr-radio-label" onClick={() => setQrType('Dynamic')}>
                                <div className={`dropdown-radio ${qrType === 'Dynamic' ? 'selected' : ''}`}>
                                    {qrType === 'Dynamic' && <div className="dropdown-radio-inner" />}
                                </div>
                                Dynamic
                            </label>
                        </div>

                        {qrType === 'Dynamic' && (
                            <div className="qr-dynamic-section">
                                <div className="qr-dynamic-hint">Enter an amount to instantly generate your dynamic QR code</div>
                                <div className="qr-dynamic-input-row">
                                    <div className="qr-input-group">
                                        <label>Amount to be collected</label>
                                        <input 
                                            type="text" 
                                            className="qr-dynamic-input" 
                                            placeholder="Enter the amount to be collected" 
                                            value={amountInput}
                                            onChange={(e) => setAmountInput(e.target.value.replace(/[^0-9]/g, ''))}
                                        />
                                    </div>
                                    <button className="qr-btn-generate" onClick={handleGenerateQR}>Generate QR</button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Display Area */}
                    {isDisplayVisible && (
                        <div className="qr-display-wrapper">
                            <div className="qr-display-card">
                                
                                {qrType === 'Dynamic' && generatedAmount ? (
                                    <>
                                        <div className="qr-dynamic-amount-label">Amount to be Collected</div>
                                        <div className="qr-dynamic-amount-val">₹ {generatedAmount}</div>
                                    </>
                                ) : (
                                    <>
                                        <div className="qr-pnb-logo-wrapper">
                                            <img src={pnbLogo} alt="PNB" />
                                        </div>
                                        <div className="qr-header-upi">UPI ID : {upiId}</div>
                                    </>
                                )}

                                <div className="qr-user-badge">
                                    <img src="https://avatar.iran.liara.run/public/boy" alt="User" />
                                    <span>{merchantName}</span>
                                </div>

                                <img src={qrUrl} alt="Valid UPI QR Code" className="qr-code-img" />

                                <div className="qr-footer-upi">UPI ID : {upiId}</div>

                                {qrType === 'Static' && (
                                    <button className="qr-btn-download">Download QR Code</button>
                                )}

                                {qrType === 'Dynamic' && generatedAmount && (
                                    <div className="qr-valid-till">Valid till {displayTime}</div>
                                )}

                                <div className="qr-powered-by">
                                    <svg width="100" height="30" viewBox="0 0 100 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <text x="50" y="10" fontSize="8" fill="#888" textAnchor="middle" fontFamily="sans-serif">POWERED BY</text>
                                        <text x="50" y="25" fontSize="16" fill="#333" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">UPI</text>
                                        <path d="M70 12 L75 18 L70 24" stroke="#ff7e00" strokeWidth="2" fill="none" />
                                        <path d="M75 12 L80 18 L75 24" stroke="#009e4f" strokeWidth="2" fill="none" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* PAYMENT SUCCESS MODAL */}
            {isPaymentSuccessModalOpen && (
                <div className="payment-success-overlay">
                    <div className="payment-success-modal" onClick={(e) => e.stopPropagation()}>
                        <h3>Payment Successful!</h3>
                        <div className="success-icon-wrapper">
                            <div className="success-icon-outer">
                                <div className="success-icon-inner">
                                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <p>Your transaction has been completed successfully.</p>
                        <button className="btn-close-payment" onClick={() => {
                            setIsPaymentSuccessModalOpen(false);
                            setGeneratedAmount(null);
                            setAmountInput('');
                        }}>Close</button>
                    </div>
                </div>
            )}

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

export default QRDetails
