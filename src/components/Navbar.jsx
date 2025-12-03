import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import { MdPersonOutline } from "react-icons/md";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { IoMenu } from "react-icons/io5";
import { IoChevronBackSharp } from "react-icons/io5";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const { setShowSearch, getCartCount } = useContext(ShopContext);

  return (
    <div className="flex items-center justify-between py-5 font-medium">
      <Link to="/">
        <img src={assets.logo} className="w-45 mb-3" alt="" />
      </Link>
      <ul className="hidden sm:flex gap-5 text-sm text-gray-700">
        <NavLink to="/" className="flex flex-col items-center gap-1">
          <p>HOME</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden   " />
        </NavLink>

        <NavLink to="/collection" className="flex flex-col items-center gap-1">
          <p>COLLECTION</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden   " />
        </NavLink>

        <NavLink to="/about" className="flex flex-col items-center gap-1">
          <p>ABOUT</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden   " />
        </NavLink>

        <NavLink to="/contact" className="flex flex-col items-center gap-1">
          <p>CONTACT</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden   " />
        </NavLink>
      </ul>

      <div className="flex items-center gap-6">
        <FiSearch
          onClick={() => setShowSearch(true)}
          size={"1.4rem"}
          className="cursor-pointer"
        />

        <div className="group relative">
          <Link to="/login">
            <MdPersonOutline size={"1.8rem"} className="cursor-pointer" />
          </Link>
        </div>

        <Link to="/cart" className="relative">
          <HiOutlineShoppingBag size={"1.6rem"} className="min-w-5" />
          <p className="absolute right-[-2px] bottom-[-2px] w-3 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]">
            {getCartCount()}
          </p>
        </Link>
        <IoMenu
          onClick={() => setVisible(true)}
          size={"1.7rem"}
          className="cursor-pointer sm:hidden"
        />
      </div>

      {/* Sidebar menu for small screens */}
      <div
        className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white translation-all ${
          visible ? "w-full" : "w-0"
        }`}
      >
        <div className="flex flex-col  text-gray-600">
          <div
            onClick={() => setVisible(false)}
            className="flex item-center gap-2 p-3 cursor-pointer"
          >
            <IoChevronBackSharp className="mt-1 h-4 rotate-180" />
            <p>Back</p>
          </div>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/"
          >
            {" "}
            HOME{" "}
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/collection"
          >
            {" "}
            COLLECTION{" "}
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/about"
          >
            {" "}
            ABOUT{" "}
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/contant"
          >
            {" "}
            CONTACT{" "}
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
