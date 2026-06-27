import React from 'react'
import './Footer.css'
import {assets} from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
            <div className="logo">
            <img src={assets.food_stall_logo1} alt="Logo" />
            </div>
            <p>Fresh and delicious food you can trust, delivered quickly and easily.
               Enjoy your favorite meals anytime with a simple and convenient ordering experience.

            </p>
            <div className = "footer-social-icons">
                <img src={assets.facebook_icon} alt="Facebook" />
                <img src={assets.twitter_icon} alt="Twitter" />
                <img src={assets.linkedin_icon} alt="LinkedIn" />
            </div>
        </div>
        <div className = "footer-content-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+1-212-456-7890</li>
                <li>contact@foodstall.com</li>
            </ul>
      </div>
      </div>
        <hr />
        <p className="footer-copyright">Copyright 2024 &copy; Foodstall.com - All Right Reserved</p>
    </div>
  )
}

export default Footer
