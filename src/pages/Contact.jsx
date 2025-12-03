import React from "react";
import Title from "../components/Title";
import NewsLetterBox from "../components/NewsLetterBox";
import { assets } from "../assets/assets";

const Contact = () => {
  return (
    <div>
      <div className="text-center text-2xl pt-10 border-t">
        <Title text1={"CONTACT"} text2={"US"} />
      </div>

      <div className="my-10 flex flex-col justify-center md:flex-row gap-10 mb-28">
        <img className="w-full md:max-w-[480px]" src={assets.img22} />
        <div className="flex flex-col justify-center item-start gap-6">
          <p className="font-semibold text-xl text-gray-600">Our Store</p>
          <p className="text-gray-500">
            54709 Willms Station <br /> Suite 350,washing,USA
          </p>
          <p className="text-gray-500"> tel (415) 555-01234</p>
          <p className="font-semibold text-xl text-gray-600">
            careers at forever
          </p>
          <p className="text-gray-500">
            54709 Willms Station <br /> Suite 350,washing,USA
          </p>
          <p>learn more about our teams and jobs openings . </p>
          <button className="border border-black px-2 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500">
            Explor jobs
          </button>
        </div>
      </div>
      <NewsLetterBox />
    </div>
  );
};

export default Contact;
