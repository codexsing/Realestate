import React, { useState } from 'react'
import { Link } from 'react-scroll'
import { FaXmark,FaBars} from 'react-icons/fa6'
import logo from '../assets/images/logo.png'
import {FaPhoneAlt, FaUserCircle} from 'react-icons/fa'
import { useDarkMode } from './DarkModeContext'
const Header = () => {

const { darkmode, toggleDarkmode } = useDarkMode();

const [isMenuOpen, setIsmenuOpen] = useState(false);

const toggleMenu = () =>{
  setIsmenuOpen(!isMenuOpen);
}
 
const closemenu = () =>{
  setIsmenuOpen(false);
}

const navItems = [
  {
    link : 'Home', path: 'hero'
  },
  {
    link : 'About', path: 'about'
  },
  {
    link : 'Properties', path: 'properties'
  },
  {
    link : 'Services', path: 'services'
  },
  {
    link : 'Testimonials', path: 'testimonials'
  },
  {
    link : 'Contact', path: 'contact'
  },

]

  return (
    <nav className= 'flex bg-white justify-between items-center gap-4 lg:px-20 px-4 py-3 sticky top-0 z-30'>
      <div id="logo">
        <img src={logo} alt="companylogo" className='lg:w-[150px] w-[120px] ' />
      </div>
      <ul className='lg:flex justify-center items-center gap-8 hidden'>
        {navItems.map(({link, path})=>( <Link key={path} className="text-black text-[15px] uppercase font-semibold cursor-pointer px-3 py-2 rounded-lg hover:bg-red-500 hover:text-white" to={path} spy={true} offset={-100} smooth={true}>{link}</Link>))}

      </ul>
      {/* mobile menu icon starts here */}

<div className='flex justify-center items-center lg:hidden' onClick={toggleMenu}>
  <div>
    {isMenuOpen ? <FaXmark className='text-black text-2xl cursor-pointer'/> : <FaBars className='text-black text-2xl cursor-pointer'/>}
  </div>
</div>
<div className={`${isMenuOpen ? 'flex' :'hidden'} w-full h-fit bg-slate-700 p-4 absolute top-[80px] left-0 lg:hidden`} onClick={closemenu}>
  <ul className='flex flex-col justify-center items-center gap-2 w-full'> {navItems.map(({link, path})=>( <Link key={path} className="text-black text-[15px] uppercase font-semibold cursor-pointer px-3 py-2 rounded-lg hover:bg-red-500 hover:text-white" to={path} spy={true} offset={-100} smooth={true}>{link}</Link>))}</ul>
</div>
<div className='flex justify-center items-center lg:gap-10 gap-2'>
  <div className='flex justify-center items-center lg:gap-3 gap-2'>
    <FaPhoneAlt className='size-5 text-red-600'/>
    <h1 className='lg:text-xl text-sm text-black font-semibold'>7987676765</h1>
    <FaUserCircle className='size-6 text-red-600 ml-5'/>
  </div>
</div>
    </nav>
  )
}

export default Header;