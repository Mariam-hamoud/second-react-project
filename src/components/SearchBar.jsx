import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
// import { FaSearch } from "react-icons/fa";
import { RxCross1 } from "react-icons/rx";
import { FiSearch } from "react-icons/fi";
import { useLocation } from "react-router-dom";

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } =
    useContext(ShopContext);
  // اظهار السيرش بار في صفحة الكولكشن فقط
  const location = useLocation();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (location.pathname.includes("/collection")) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [location]);

  return showSearch && visible ? (
    <div className="border-t border-b bg-gray-50 text-center ">
      <div className="inline-flex item-center justify-center border border-gray-400 px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:w-1/2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 outline-none bg-inherit text-sm"
          type="text"
          placeholder="Search"
        />
        {/* <FaSearch className='w-4'  /> */}
        <FiSearch className="w-4" size={"1.6rem"} />
      </div>
      <RxCross1
        size={"1.6rem"}
        onClick={() => setShowSearch(false)}
        className="inline w-5 cursor-pointer "
      />
    </div>
  ) : null;
};

export default SearchBar;
