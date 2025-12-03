import React from "react";

const NewsLetterBox = () => {
  const onSubmitHandle = (event) => {
    event.preventDefault();
  };

  return (
    <div className="text-center">
      <p className="text-2xl font-medium text-gray-800">
        Subscribe now & get 20% off{" "}
      </p>
      <p className="text-gray-400 mt-3 ">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus
        sequi voluptates consequatur id odit ea, ipsam a.
      </p>
      <form
        onSubmit={onSubmitHandle}
        className="w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3 rounded"
      >
        <input
          className="w-full sm:flex-1 outline-none"
          type="email"
          placeholder="Enter your name "
          required
        />
        <button
          type="submit"
          className="bg-black text-white text-xs px-10 py-4 rounded"
        >
          {" "}
          SUBSCRIBE
        </button>
      </form>
    </div>
  );
};

export default NewsLetterBox;
