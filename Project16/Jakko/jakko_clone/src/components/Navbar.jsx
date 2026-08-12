// import React from 'react'
import {FaSearch, FaUser, FaShoppingCart, FaFacebookF, FaInstagram, FaTwitter, FaYoutube} from 'react-icons/fa'





function Navbar() {
  return (
    <header>
        {/* Top Annoucment Bar  */}
        <div className='top-bar'>
            <p>FREE RETURNS. STANDARD SHIPPING ORDERS $99+</p>
            <div className='top-bar-icons'>
                <FaFacebookF />
                <FaInstagram />
                <FaTwitter />
                <FaYoutube />
            </div>
        </div>

        {/* Main Navbar */}
        <nav className='navbar'>
            <div className='logo'>
                Jakko <span className='logo-icon'>▲</span>
            </div>

            <div className='search-bar'>
                <FaSearch className='search-icon' />
                <input type='text' placeholder='Search' />
            </div>

            <ul className='nav-links'>
                <li>MEN <span>▾</span></li>
                <li>WOMEN <span>▾</span></li>
                <li>ACCESSORIES <span>▾</span></li>
                <li>HOME <span>▾</span></li>
                <li>JEWELRY <span>▾</span></li>
            </ul>

            <div className='nav-icons'>
                <FaUser />
                <div className='cart-icon'>
                    <FaShoppingCart />
                    <span className='cart-count'>2</span>
                </div>
            </div>
        </nav>
    </header>
  )
}

export default Navbar