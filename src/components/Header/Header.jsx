import React from 'react';
import { Link, NavLink } from 'react-router';

const Header = () => {
    return (
        <div>
            <h1>This is Header</h1>
            <div className='flex gap-5'>
                <NavLink to="/" className='btn btn-primary'>Home</NavLink>
                <NavLink to="/mobiles" className='btn btn-primary'>Mobiles</NavLink>
                <NavLink to="/laptops" className='btn btn-primary'>Laptops</NavLink>
                <NavLink to="/users" className='btn btn-primary'>Users</NavLink>
                <NavLink to="/users2" className='btn btn-primary'>Users2</NavLink>
                <NavLink to="/posts" className='btn btn-primary'>Posts</NavLink>
            </div>
        </div>
    );
};

export default Header;