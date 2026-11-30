
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  Sprout,
  ShoppingBag,
  UserRound,
  X,
  ArrowLeft
} from 'lucide-react'
import { useCart } from '../context/CartContext'

function Navbar() {
  const { cartCount } = useCart()

  const [showProfile, setShowProfile] = useState(false)
  const [step, setStep] = useState('mobile')
  const [mobile, setMobile] = useState('')
  const [otp, setOtp] = useState('')
  const [loggedIn, setLoggedIn] = useState(false)

  const sendOtp = () => {
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      alert('Enter a valid 10-digit Indian mobile number.')
      return
    }

    setStep('otp')
  }

  const verifyOtp = () => {
    if (!/^\d{6}$/.test(otp)) {
      alert('Enter a valid 6-digit OTP.')
      return
    }

    setLoggedIn(true)
    setShowProfile(false)
    setStep('mobile')
    setOtp('')
  }

  const logout = () => {
    setLoggedIn(false)
    setMobile('')
  }

  return (
    <>
      <header className="navbar">
        <nav className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Shop</NavLink>
          <NavLink to="/about">Our Story</NavLink>
          <NavLink to="/guides">Growing Guides</NavLink>
        </nav>

        <Link to="/" className="brand">
          <Sprout size={30} />
          <span>root <b>&</b> rise</span>
        </Link>

        <div className="nav-actions">
          <Link to="/cart" className="cart-button">
            <ShoppingBag size={21} />
            <span>Cart</span>
            <span className="cart-count">{cartCount}</span>
          </Link>

          <button
            className="profile-button"
            onClick={() => setShowProfile(true)}
          >
            <UserRound size={20} />
            <span>{loggedIn ? 'Account' : 'Profile'}</span>
          </button>
        </div>
      </header>

      {showProfile && (
        <div
          className="profile-overlay"
          onClick={() => setShowProfile(false)}
        >
          <div
            className="profile-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="profile-close"
              onClick={() => setShowProfile(false)}
            >
              <X size={22} />
            </button>

            {loggedIn ? (
              <div className="profile-content">
                <div className="profile-icon">
                  <UserRound size={30} />
                </div>

                <h2>Your Account</h2>
                <p>Welcome to Root & Rise!</p>
                <strong>+91 {mobile}</strong>

                <button
                  className="profile-submit"
                  onClick={logout}
                >
                  Logout
                </button>
              </div>
            ) : step === 'mobile' ? (
              <div className="profile-content">
                <div className="profile-icon">
                  <Sprout size={32} />
                </div>

                <h2>Welcome to Root & Rise</h2>
                <p>Enter your mobile number to continue.</p>

                <label htmlFor="mobile">Mobile Number</label>
                <div className="mobile-input">
                  <span>+91</span>
                  <input
                    id="mobile"
                    type="tel"
                    maxLength="10"
                    placeholder="Enter 10-digit number"
                    value={mobile}
                    onChange={(e) =>
                      setMobile(e.target.value.replace(/\D/g, ''))
                    }
                  />
                </div>

                <button
                  className="profile-submit"
                  onClick={sendOtp}
                >
                  Continue
                </button>

                <small>
                  By continuing, you agree to our Terms and Privacy Policy.
                </small>
              </div>
            ) : (
              <div className="profile-content">
                <button
                  className="otp-back"
                  onClick={() => setStep('mobile')}
                >
                  <ArrowLeft size={17} /> Change number
                </button>

                <div className="profile-icon">
                  <UserRound size={30} />
                </div>

                <h2>Verify your number</h2>
                <p>Enter the six-digit OTP sent to +91 {mobile}.</p>

                <input
                  className="otp-input"
                  type="text"
                  inputMode="numeric"
                  maxLength="6"
                  placeholder="000000"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, ''))
                  }
                />

                <button
                  className="profile-submit"
                  onClick={verifyOtp}
                >
                  Verify & Continue
                </button>

                <small>
                  Demo mode: No real OTP is sent or verified.
                </small>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar
