import React, { useState } from "react";

const Login = () => {
  const [currentState, setCurrentState] = useState("Sing Up");

  const OnSubmitHandler = async (e) => {
    e.preventDefault();
  };
  return (
    <div>
      <form
        onSubmit={OnSubmitHandler}
        className="flex flex-col item-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800"
      >
        <div className="inline-flex items-center gap-2 mb-2 mt-10 ">
          <p className="prata-regular text-3xl "> {currentState}</p>
          <hr className="border-none h-[1.5px] w-8 bg-gray-800 " />
        </div>

        {currentState === "Login" ? (
          ""
        ) : (
          <input
            type="text"
            className=" w-full px-2 py-2 border border-gray-800"
            placeholder="input your fullName..."
            required
          />
        )}
        <input
          type="email"
          className=" w-full px-2 py-2 border border-gray-800"
          placeholder="input your email..."
          required
        />
        <input
          type="password"
          className=" w-full px-2 py-2 border border-gray-800"
          placeholder="input your password..."
          required
        />
        <div className="w-full flex justify-between text-sm mt-[-8px]">
          <p className="cursor-pointer"> Forgot your password?</p>
          {currentState === "Login" ? (
            <p
              className=" cursor-pointer"
              onClick={() => setCurrentState("Sign Up")}
            >
              Create acount
            </p>
          ) : (
            <p
              className=" cursor-pointer"
              onClick={() => setCurrentState("Login")}
            >
              Login Here
            </p>
          )}
        </div>

        <div className="flex justify-center">
          <button className="bg-black text-white font-light px-2 py-2 mt-4 w-[100px] flex justify-center items-center ">
            {currentState === "Login" ? "Login" : "Sign Up"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
