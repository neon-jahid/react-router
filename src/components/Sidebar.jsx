import React from 'react';
import { NavLink } from 'react-router';

function Sidebar() {
    return (
        <aside>
            <nav className='flex flex-col gap-6'>
                <NavLink to={'/'}>Home</NavLink>
                <NavLink to={'/about'}>About</NavLink>
                <NavLink to={'/contact'}>Contact</NavLink>
                <NavLink to={'/users'}>Users</NavLink>
            </nav>
        </aside>
    );
}

export default Sidebar;
