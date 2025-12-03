import React, { useContext, useState } from "react";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
// import { assets } from '../assets/assets';
import { ShopContext } from "../context/ShopContext";

const PlaceOrder = () => {
  const [method, setMethod] = useState("cod");
  const { navigate } = useContext(ShopContext);

  return (
    <div className="flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t">
      {/* --------------------- left side --------------------- */}
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
        <div className="text-xl sm:text-2xl my-3">
          <Title text1={"DELIVERY"} text2={"INFORMATION"} />
        </div>

        <div className="flex gap-3 ">
          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text"
            placeholder="first name "
          />
          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text"
            placeholder="last name "
          />
        </div>

        <input
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="email"
          placeholder="Email address "
        />
        <input
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="text"
          placeholder="Street"
        />
        <div className="flex gap-3 ">
          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text"
            placeholder="city "
          />
          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text"
            placeholder="state "
          />
        </div>

        <div className="flex gap-3 ">
          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="number"
            placeholder="Zipcode "
          />
          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text"
            placeholder="country "
          />
        </div>

        <input
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="number"
          placeholder="phone "
        />
      </div>

      {/* --------------- right side ---------------- */}

      <div className="mt-8 ">
        <div className="mt-8 min-w-80">
          <CartTotal />
        </div>

        <div className="mt-12">
          <Title text1={"PAYMENT"} text2={"METHOD"} />
          {/* -------------- pyment method selection  -------------- */}
          <div className="flex gap-3 flex-col lg:flex-row">
            <div
              onClick={() => setMethod("strip")}
              className="flex items-center gap-3 border p-2 px-3 curso-pointer "
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${
                  method === "strip" ? "bg-green-400" : ""
                } `}
              ></p>
              <p className=" text-sm font-medium mx-4 ">strip</p>
              {/* <img className='h-7 mx-2 pr-5 ' src={assets.strip} alt="" /> */}
            </div>

            <div
              onClick={() => setMethod("razorpy")}
              className="flex items-center gap-3 border p-2 px-3 curso-pointer "
            >
              <p
                className={`min-w-3.5 h-3.5 rounded-full ${
                  method === "razorpy" ? "bg-green-400" : ""
                }`}
              ></p>
              <p className=" text-sm font-medium mx-4 ">razorpy</p>
              {/* <img className='h-7 mx-8 ' src="" alt="" /> */}
            </div>

            <div
              onClick={() => setMethod("cod")}
              className="flex items-center gap-3 border p-2 px-3 curso-pointer "
            >
              <p
                className={`min-w-3.5 h-3.5 rounded-full ${
                  method === "cod" ? "bg-green-400" : ""
                }  `}
              ></p>
              <p className="text-gray-500 text-sm font-medium mx-4 ">
                CACH ON DELIVERY
              </p>
            </div>
          </div>

          <div className="w-full text-end mt-8">
            <button
              onClick={() => navigate("/orders")}
              className="bg-black text-white px-16 py-3 text-sm"
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
