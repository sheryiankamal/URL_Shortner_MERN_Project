import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from '@tanstack/react-router'; // Import Link from tanstack
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slice/authSlice';
import { logoutUser } from '../api/User.api';

const Navbar = () => {
    const {isAuthenticated} =useSelector((state)=>state.auth)
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = async() => {
        const {data} =await logoutUser();
        dispatch(logout());
        navigate({to: '/auth'})
    };
    
    return (
        <nav className="flex justify-between items-center px-8 py-4 bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 text-white shadow-lg">
            <div className="font-extrabold text-3xl tracking-wide flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-300 rounded-full mr-2 flex items-center justify-center text-blue-900 font-bold">U</span>
                <Link to='/' className='hover:underline decoration-2 '>UrlShortner</Link>
            </div>
            <div className="flex items-center gap-4">
                {isAuthenticated ? (
                    <>
                       <button onClick={handleLogout} className="px-4 py-2 bg-white text-blue-900 rounded hover:bg-blue-100 transition font-semibold shadow">
                          Logout
                       </button>
                        
                    </>
                ) : (
                    <Link to="/auth" className="px-4 py-2 bg-white text-blue-900 rounded hover:bg-blue-100 transition font-semibold shadow">
                        Login
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;