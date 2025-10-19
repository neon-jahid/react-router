import React from 'react';
import { NavLink } from 'react-router';
import './Navbar.css';

function Navbar() {
    return (
        <div>
            <h2>This is Navbar</h2>
            <nav className='flex gap-3 font-bold cursor-pointer underline'>
                <NavLink to={'/'}>Home</NavLink>
                <NavLink to={'about'}>About</NavLink>
                <NavLink to={'/contact'}>Contact</NavLink>
                <NavLink to={'/users'}>Users</NavLink>
                <NavLink to={'/todos'}>Todos</NavLink>
            </nav>
        </div>
    );
}

export default Navbar;
