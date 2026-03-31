import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
          <div className="footer-comtent-left">
            <div className="footer-content-right">
               <img src={assets.logo} alt="" />
               <p>Lorem IPsum is simply dummy text of printing and typesetting industry.</p>
            <div className="footer-social-icons">
              <img src={assets.facebook_icon} alt="" />
              <img src={assets.twitter_icon} alt="" />
              <img src={assets.linkedin_icon} alt="" />
            </div>
            </div>
            <div className="footer-content-centre">
              <h2>COMPANY</h2>
              <ul>
                <li>home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
              </ul>

              </div>
              <div className="footer-content-right"></div>
                <h2>GET IN TOUCH</h2>
                <ul>
                  <li>+1-212-456-7890</li>
                  <li>contact@tomato.com</li>
                </ul>
            </div>
        </div>
        <p className="footer-copyright"></p>
    </div>
  )
}

export default Footer
