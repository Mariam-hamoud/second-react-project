import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-10 text-sm">
        <div>
          <img className="w-45 mt-5 mb-4" src={assets.logo} alt="" />
          <p className="w-full md:w-2/3 text-gray-600 ">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Omnis
            fugit similique reiciendis assumenda perspiciatis rem quae hic ipsam
            eligendi tempore, beatae, libero consequuntur minima quidem delectus
            repellat, harum ab modi!
          </p>
        </div>

        <div>
          <p className="text-xl font-medium mb-4 mt-5">COMPANY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>Home </li>
            <li>About Us</li>
            <li>Delivery</li>
            <li> Privacy policy</li>
          </ul>
        </div>

        <div>
          <p className="text-xl font-medium mb-4 mt-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>+1-212-456-7890</li>
            <li>contact@forever.com</li>
          </ul>
        </div>
      </div>

      <div>
        <hr />
        <p className="py-5 text-sm text-center">
          copyright 2024@ forever.com - All Right Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
