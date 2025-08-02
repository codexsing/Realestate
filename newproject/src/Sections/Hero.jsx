import React, { useEffect } from 'react'
import { useDarkMode } from '../components/DarkModeContext'
import heroimg from '../assets/images/hero1.webp'
import {motion} from 'framer-motion'

const Hero = () => {
   

    const {darkmode, toggleDarkmode} =useDarkMode();

  return (
    <>
    
    <div className={`${darkmode ? 'dark bg-black' : 'light bg-white'}`}>
      <section id="hero" className='w- [95%] h-[600px] m-auto bg-cover bg-center rounded-xl flex justify-center flex-col items-start lg:px-28px px-10 gap-7 z-20' style={{backgroundImage: `url(${heroimg})`}}>
      <h1 className='text-6xl font-semibold text-white lg:pr-[500px] pr-0 lg:leading-[70px] leading-[60px]'>
        <motion.div      className="box"
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{
          duration: 2,         // Duration of 2 seconds
          ease: "linear",      // Ease-in transition (slow start)
        }}>
        Find Your Next Home In Lonavala
        </motion.div>
        </h1>
      <motion.div
                className="text-white"
                initial={{ opacity: 0 }}  // Initial state (invisible)
                animate={{ opacity: 1 }}  // Final state (fully visible)
                transition={{
                  duration: 2,         // Duration of 2 seconds
                  ease: "easeInOut",      // Ease-in transition (slow start)
                }}
       
      >
        "Find your dream home today — where comfort meets convenience in the perfect neighborhood!"
        "Step into a space that fits your lifestyle and makes every day feel like a new beginning!"
        
      </motion.div>
          </section>
    </div>
    <div className={`${darkmode ? 'dark bg-black' : 'light bg-transparent'} z-10`}>
      <div id="form" className={`${darkmode ? 'dark bg-black' : 'light bg-white'} lg:w-[70%] w-full m-auto grid lg:grid-cols-4 grid-cols-1 justify-center items-center gap-6 p-8 rounded-xl mt-14`}>
        <div className='w-full'>
          <h1 className='text-black font-semibold dark:text-white'>Location</h1>
          <input type="text" placeholder="Enter an address, state, city or pincode" className='bg-white p-2 w-full mt-2 border-b-[1px] border-[#c9c7c1]' />
        </div>
        <div className='w-full'>
        <h1 className='text-black font-semibold dark:text-white'>Type</h1>
        
        <select name="selectOption" id="selectOption" className='bg-white p-2 border-b-[1px] w-full mt-2 border-[#c9c7c1] text-gray-500 text-md'>
          <option value="disabled selected">Select Property</option>
          <option value="option1">Rentals</option>
          <option value="option2">Sales</option>
          <option value="option3">Commercials</option>
        </select>
        
        </div>
        <div className='w-full'>
        <h1 className='text-black font-semibold dark:text-white'>Category</h1>
        <select name="selectOption" id="selectOption" className='bg-white p-2 border-b-[1px] w-full mt-2 border-[#c9c7c1] text-gray-500 text-md'>
          <option value="disabled selected">Property Category</option>
          <option value="option1">Apartments</option>
          <option value="option2">Duples</option>
          <option value="option3">Condos</option>
          <option value="option4">Condos</option>
        </select>
        </div>

        <div className='w-full' >
          <button className='bg-red-600 dark:bg-red-700 hover:bg-black dark:hover:bg-white dark:hover:text-black text-lg p-4 w-full text-white font-semibold rounded-xl cursor-pointer transform hover:scale-110 transition-transform duration-300'>SUBMIT</button>
        </div>
      </div>


    </div>
    </>

  )
}

export default Hero