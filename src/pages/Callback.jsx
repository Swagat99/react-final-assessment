import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { handleCallback } from '../auth/authService'

function Callback() {
    const navigate = useNavigate()

    useEffect(() => {
        handleCallback()
            .then(user => {
                console.log('Logged in user:', user)
                navigate('/dashboard')
            })
            .catch(err => {
                console.error('Callback error:', err)
                navigate('/')
            })
    }, [])

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #A20E37 0%, #3d0415 100%)'
        }}>
            <div style={{
                background: 'white',
                borderRadius: '16px',
                padding: '48px',
                textAlign: 'center',
                boxShadow: '0 24px 60px rgba(0,0,0,0.3)'
            }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>⏳</div>
                <h2 style={{ color: '#A20E37', marginBottom: '8px' }}>Authenticating...</h2>
                <p style={{ color: '#666' }}>Please wait while we log you in securely.</p>
            </div>
        </div>
    )
}

export default Callback