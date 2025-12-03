import React from 'react'
import { RiExchangeFundsFill } from "react-icons/ri";
import { IoShieldCheckmark } from "react-icons/io5";
import { BiSupport } from "react-icons/bi";




const OurPolicy = () => {
  return (
    <div className='flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-20 text-xs sm:text-sm md:text-base text-gray-700 '>
        <div>
            <RiExchangeFundsFill size={'2rem'} className='w-12 m-auto mb-5 ' />
            <p className='font-semibold'>Easy Exchange Policy </p>
            <p className='text-gray-400'>we offer hassle free exchange policy </p>
        </div>

        <div>
            <IoShieldCheckmark  size={'2rem'} className='w-12 m-auto mb-5 ' />
            <p className='font-semibold'>7 Day return policy</p>
            <p className='text-gray-400'>we provide 7 day free return policy </p>
        </div>

        <div>
            <BiSupport  size={'2rem'} className='w-12 m-auto mb-5 ' />
            <p className='font-semibold'>Best customer supports </p>
            <p className='text-gray-400'>we provide 24/7 customer support </p>
        </div>
    </div>
  )
}

export default OurPolicy
