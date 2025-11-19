import React from 'react';
import '../css/navbar.css';
import { Link } from 'react-router-dom';
import { FaPlus } from 'react-icons/fa';
import { MdLogout } from 'react-icons/md';
import { AiFillHome } from 'react-icons/ai'

const Navbar = ({ currentUser, isOpen, setCurrentUser, setIsOpen }) => {
    return (
        <nav>
            <div></div>
            <div className='nav-middle mt-3'>
                <Link className='nav-link' to='/'><AiFillHome /></Link>
                <div className='nav-link' onClick={() => setIsOpen(!isOpen)}><FaPlus /></div>
            </div>
            <div className='nav-link' onClick={() => {localStorage.removeItem('tracker_user'); setCurrentUser(null)}}><MdLogout /></div>



        </nav>
    )
};
export default Navbar;
