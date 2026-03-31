import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'
import { AuthContext } from '../../context/AuthContext'

const Navbar = () => {

    const [menu, setMenu] = useState("home");
    const { getTotalCartAmount } = useContext(StoreContext);
    const { user, logout, userName } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className='navbar'>
           <Link to='/'><img src={assets.logo} alt="" className='logo' /></Link>
           <ul className="navbar-menu">
            <li onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}><Link to='/'>Home</Link></li>
            <li onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ""}><a href='#explore-menu'>Menu</a></li>
            {user && (
              <li onClick={() => setMenu("profile")} className={menu === "profile" ? "active" : ""}><Link to='/profile'>Profile</Link></li>
            )}
           </ul>
          <div className="navbar-right">
              <img src={assets.search_icon} alt="" />
              <div className="navbar-search-icon">
                  <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link>
                  <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
              </div>
              {user ? (
                  <div className="navbar-user">
                    <p className="username">{userName}</p>
                    <button onClick={handleLogout}>Logout</button>
                  </div>
              ) : (
                  <Link to='/login'><button>Sign In</button></Link>
              )}
          </div>
        </div>
    )
}

export default Navbar