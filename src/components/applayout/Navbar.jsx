import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdHomeWork } from "react-icons/md";
import { RiProfileLine } from "react-icons/ri";
import { BsTelephoneFill } from "react-icons/bs";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  const handleShowNav = () => {
    setShowMenu(!showMenu);
  };

  return (
    <>
      <div className="grid grid-cols-[.3fr_1fr] h-25 items-center">
        <div className="ml-[2rem] sm:ml-10 md:ml-15 lg:ml-20 text-2xl w-full">
          Weblogo
        </div>
        <div className="flex justify-end">
          <ul className="hidden lg:flex sm:hidden md:flex gap-10 lg:mr-20 md:mr-10">
            <li className="relative group cursor-pointer">
              <h1 className="mb-[.1rem]">Home</h1>
              <span className="absolute h-[.15rem] rounded-full bg-black w-0 left-0 bottom-0 transition-all duration-300 group-hover:w-full"></span>
            </li>
            <li className="relative group cursor-pointer">
              <h1 className="mb-[.2rem]">About</h1>
              <span className="absolute h-[.15rem] rounded-full bg-black w-0 left-0 bottom-0 transition-all duration-300 group-hover:w-full"></span>
            </li>
            <li className="relative group cursor-pointer">
              <h1 className="mb-[.2rem]">Contact</h1>
              <span className="absolute h-[.15rem] left-0 bottom-0 w-0 rounded-full bg-black transition-all duration-300 group-hover:w-full"></span>
            </li>
          </ul>

          <div className="flex md:hidden mr-10">
            <GiHamburgerMenu onClick={handleShowNav} />
          </div>
        </div>

        {showMenu && (
          <div
            className="fixed inset-0 bg-black/30 z-40"
            onClick={handleShowNav}
          ></div>
        )}
        <div
          className={`fixed z-50 h-full bg-gray-200 w-[80%] top-0 bottom-0 transition-transform ease-in-out duration-300 transform ${
            showMenu ? "translate-x-0" : "-translate-x-full"
          } shadow-[4px_0_10px_rgba(0,0,0,0.2)]`}
        >
          <ul className="absolute top-25 ml-5 flex flex-col gap-5">
            <li className="relative group cursor-pointer">
              <div className="flex items-center gap-4">
                <MdHomeWork className="text-2xl" />
                <h1 className="mb-[.1rem] text-xl">Home</h1>
              </div>

              <span className="absolute h-[.15rem] rounded-full bg-black w-0 left-0 bottom-0 transition-all duration-300 group-hover:w-full"></span>
            </li>
            <li className="relative group cursor-pointer">
              <div className="flex items-center gap-4">
                <RiProfileLine className="text-2xl" />
                <h1 className="mb-[.2rem] text-xl">About</h1>
              </div>

              <span className="absolute h-[.15rem] rounded-full bg-black w-0 left-0 bottom-0 transition-all duration-300 group-hover:w-full"></span>
            </li>
            <li className="relative group cursor-pointer">
              <div className="flex items-center gap-4">
                <BsTelephoneFill className="text-2xl" />
                <h1 className="mb-[.2rem] text-xl">Contact</h1>
              </div>

              <span className="absolute h-[.15rem] left-0 bottom-0 w-0 rounded-full bg-black transition-all duration-300 group-hover:w-full"></span>
            </li>
          </ul>

          <p className="absolute bottom-4 left-15 text-xl">
            Powered by Technologies
          </p>
        </div>
      </div>
    </>
  );
};

export default Navbar;
