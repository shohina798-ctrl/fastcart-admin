import { NavLink, Outlet } from 'react-router-dom';
import logo from '/logoBl.png';
import Search from 'antd/es/transfer/search';
import { Heart, ShoppingCart, User } from 'lucide-react';

const LayoutPerson = () => {
  return (
    <div>
      <div>
        <header>
            <img src = {logo} />
            <div>
                <NavLink to="/user" className={({ isActive }) => isActive ? 'underline' : ''}>Home</NavLink>
                <NavLink to="/" className={({ isActive }) => isActive ? 'underline' : ''}>Contact</NavLink>
                <NavLink to="/" className={({ isActive }) => isActive ? 'underline' : ''}>About</NavLink>
                <NavLink to="/" className={({ isActive }) => isActive ? 'underline' : ''}>Sign Up</NavLink>
            </div>
            <div>
                <Search/>
                <Heart/>
                <ShoppingCart/>
                <User/>
            </div>
        </header>
      </div>
      <Outlet/>
    </div>
  )
}

export default LayoutPerson
