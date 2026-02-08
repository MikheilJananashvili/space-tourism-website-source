import { NavLink } from 'react-router-dom'
import logo from '../assets/shared/logo.svg'
import './Header.css'
import menuBtn from '../assets/shared/icon-hamburger.svg'
import { useState } from 'react'
import { Navigation } from './Navigation'

const Header = () => {

    const [activeMenu, setActiveMenu] = useState<boolean>(false)

    const toggleMenu = () => {
        setActiveMenu(true)
    }

    return (
        <div className='header'>
            <img src={logo} className='logo' />

            <div className='nav'>
                <div className='navigation'>
                    <NavLink to="/" end className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}>
                        <p><span>00</span>HOME</p>
                    </NavLink>

                    <NavLink to="/destination" className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}>
                        <p><span>01</span>DESTINATION</p>
                    </NavLink>

                    <NavLink to="/crew" className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}>
                        <p><span>02</span>CREW</p>
                    </NavLink>

                    <NavLink to="/technology" className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}>
                        <p><span>03</span>TECHNOLOGY</p>
                    </NavLink>
                </div>
            </div>

            <div className='media-nav'>
                <button className='menu-btn' onClick={toggleMenu}> <img src={menuBtn} /></button>

                {activeMenu ? <Navigation setActiveMenu={setActiveMenu} /> : null}
            </div>
        </div>
    )
}

export default Header
