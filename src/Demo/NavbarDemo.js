import React from 'react';
import '../css/navbar.css';
import { Link } from 'react-router-dom';
import { FaPlus } from 'react-icons/fa';
import { AiFillHome } from 'react-icons/ai'

const NavbarDemo = ({ isOpen, setIsOpen }) => {
    return (
        <nav>
            <div></div>
            <div className='nav-middle'>
                <Link className='nav-link' to='/demo'><AiFillHome/></Link>
                <div className='nav-link' onClick={() => setIsOpen(!isOpen)}><FaPlus /></div>
            </div>
            <div></div>
        </nav>
    )
};
export default NavbarDemo;
