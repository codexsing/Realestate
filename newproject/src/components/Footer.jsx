import React, { useEffect } from "react";
import { useDarkMode } from "./DarkModeContext";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaBuilding,
  FaMobile,
  FaFax,
  FaArrowUp,
  FaMoon,
  FaSun,
  FaVoicemail,
} from "react-icons/fa";
import { Link } from "react-scroll";
import { IoMdMail } from "react-icons/io";
import prop7 from "../assets/images/prop7.jpg";
import prop8 from "../assets/images/prop8.jpg";
const Footer = () => {
  const { darkmode, toggleDarkmode } = useDarkMode();

  return (
    <>
      <footer className="bg-gray-600 w-full m-auto lg:px-20 px-10 py-20 grid lg:grid-cols-3 grid-cols-1 justify-center items-start lg:gap-20 gap-10">
        <div className="flex flex-col justify-center items-start gap-5">
          <h1 className="text-white text-2xl font-semi-bold"> About us</h1>
          <p className="text-white text -justify">
            {" "}
            we are dedicated to providing exceptional that meet the needs of our
            customers. With a passion for quality and innovation, we strive to
            make a positive impact in. Our team works tirelessly to deliver
            excellence and exceed expectations every day."
          </p>
          <div
            id="social-icons"
            className="flex justify-start items-cenetr gap-4 mt-4"
          >
            <div className="p-3 rounded-xl bg-white hover:bg-blue-300 hover:text-red-500 cursor-pointer transform hover:scale-110 transition-transform duration-300">
              <FaFacebook className="size-5" />
            </div>
            <div className="p-3 rounded-xl bg-white hover:bg-blue-300 hover:text-red-500 cursor-pointer transform hover:scale-110 transition-transform duration-300">
              <FaInstagram className="size-5" />
            </div>
            <div className="p-3 rounded-xl bg-white hover:bg-blue-300 hover:text-red-500 cursor-pointer transform hover:scale-110 transition-transform duration-300">
              <FaTwitter className="size-5" />
            </div>
            <div className="p-3 rounded-xl bg-white hover:bg-blue-300 hover:text-red-500 cursor-pointer transform hover:scale-110 transition-transform duration-300">
              <FaYoutube className="size-5" />
            </div>
          </div>
          <h1 className="text-white mt-8">
            Copyright RealEstate, All Rights Reserved
          </h1>
        </div>
        <div className="flex flex-col justify-center items-start gap-5">
          <h1 className="text-white text-2xl font-semibold">Contact Us</h1>
          <div className="flex justify-center items-center gap-3">
            <FaBuilding className="text-white size-5" />
            <p className="text-slate-200">
              You can contact us at any time from anywhere.
            </p>
          </div>
          <div className="flex justify-center items-center gap-3">
            <FaMobile className="text-white size-5" />
            <p className="text-slate-200">+7986789800</p>
          </div>
          <div className="flex justify-center items-center gap-3">
            <FaFax className="text-white size-5" />
            <p className="text-slate-200">6787436669</p>
          </div>
          <div className="flex justify-center items-center gap-3">
            <IoMdMail className="text-white size-5" />
            <p className="text-slate-200">st7879@gmail.com</p>
          </div>
        </div>
        <div className="flex flex-col justify-center items-start gap-5">
          <h1 className="text-white text-2xl font-semibold">
            Latest Properties
          </h1>
          <div className="flex justify-center items-center gap-4">
            <img src={prop7} alt="" className="w-[120px] rounded-lg transform hover:scale-110 cursor-pointer transition-transform duration -300" />
            <div>
              <h1 className="text-lg text-white"> Villa with amazing view</h1>
              <p className="text-slate-400">$287.99</p>
            </div>
          </div>
          <div className="flex justify-center items-center gap-4">
            <img src={prop8} alt="" className="w-[120px] rounded-lg transform hover:scale-110 cursor-pointer transition-transform duration -300" />
            <div>
              <h1 className="text-lg text-white">Beach side flat</h1>
              <p className="text-slate-400">$297.99</p>
            </div>
          </div>
        </div>
      </footer>

      {/*slide to up button */}

      <div id="icon-box" className="bg-red-600 p-4 rounded-full hover:bg-black cursor-pointer fixed lg:bottom-12 bottom-6 right-6">
        <Link to="hero" spy={true} offset={-100} smooth={true}>
        <FaArrowUp className="size-5 text-white"/> 
        </Link>
      </div>

      {/*darkmode*/}

     
    </>
  );
};

export default Footer;
