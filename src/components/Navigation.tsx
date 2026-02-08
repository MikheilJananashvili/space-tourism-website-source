import { NavLink } from 'react-router-dom'
import './Navigation.css'

type NavigationProps = {
    setActiveMenu: React.Dispatch<React.SetStateAction<boolean>>
}

export const Navigation = ({ setActiveMenu }: NavigationProps) => {
    return (
        <div className='menu'>
            <div className='up'>
                <div></div>
                <button className='x' onClick={() => setActiveMenu(false)}>X</button>
            </div>
            <div className='menu-list'>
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
    )
}
