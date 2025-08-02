import React, { useEffect } from 'react'
import { useDarkMode } from '../components/DarkModeContext'
import AOS from 'aos'
import 'aos/dist/aos.css'

const Contact = () => {

 useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 800,
      easing: 'ease-in-sine',
      delay:100,
    });
  },[])

     const {darkmode, toggleDarkmode} =useDarkMode();

  return (
    <div className={`${darkmode ? 'dark bg-black' : 'light bg-transparent'} pb-20`}>
      <section id="contact" className={`${darkmode ? 'dark bg-gray' : 'light bg-red-100'} lg:w-[95%] w-full h-fit m-auto rounded-xl grod lg:grid-cols-2 grid-cols-1 justrify-center items-start lg:px-36 px-6 py-20 gap-10`}>
        <div data-aos="zoom-in" className='bg-white dark-bg-white p-10 flex flex-col justify-center items-start gap-4 rounded-xl'>
          <h1 className='text-2xl text-black font-semibold dark:text-black'>Send us a message today</h1>
          <input type="text" placeholder='Enter your full name here' className='w-full px-6 py-3 border-2 border-gray-200 rounded-xl' />
          <input type="email" placeholder='Enter your E-mail here' className='w-full px-6 py-3 border-2 border-gray-200 rounded-xl' />
          <input type="number" placeholder='Enter your phone number here' className='w-full px-6 py-3 border-2 border-gray-200 rounded-xl' />
          <textarea name="" id="" cols="30" rows="10" className='w-full px-6 py-3 border-2 border-gray-200 rounded-xl'></textarea>
          <button className='bg-red-600 w-full text-md px-8 py-3 text-white font-semibold rounded-xl hover:bg-black cursor-pointer '>SEND EMAIL</button>
        </div>
        <div className='flex flex-col justify-center items-start gap-8 lg:p-20 p-6'>
          <h1 data-aos='zoom-in' data-aos-delay='200' className='text-red-500 ' >REACH US</h1>
          <h1 data-aos='zoom-in' data-aos-delay='400' className='text-black text-[40px] font-semibold leading-10 dark:text-black'> "Get in Touch – We're Here to Help!"</h1>
          <p data-aos='zoom-in' data-aos-delay='600' className='text-xl text-gray-600 text-justify'>
          Feel free to contact us anytime! We’re always here to assist you with any questions or concerns you may have. Whether it's for support, inquiries, or feedback, our team is ready and eager to help. Reach out through the provided contact methods, and we’ll respond promptly. Your satisfaction is our priority, and we look forward to hearing from you!
          </p>
          <button className='bg-red-600 text-md py-4 px-8 text-white rounded-xl transform hover:scale-110 cursor-pointer'>SEND EMAIL</button>
        </div>
      </section>
    </div>
  )
}

export default Contact