import React from 'react'
import {Link} from 'react-router-dom'


const LandingScreen = () => {
  
   return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      {/* Card */}
      <div className="w-[370px] min-h-[85vh] bg-gray-50 shadow-md rounded-lg p-8 flex flex-col justify-start">
        
    <div className=" flex flex-col items-start justify-end text-center h-[75vh] ">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        Welcome to PopX
      </h1>
      <p className="text-gray-500 text-lg mb-4 text-left  ">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit.
      </p>

      <div className="space-y-3">
        <Link to='/signup'>
        <button className=" w-full py-2 rounded-md bg-violet-600 hover:bg-violet-700 text-white font-semibold transition cursor-pointer">
          Create Account
        </button>
        </Link>
       
       <Link to='/login'>
        <button  className="w-full py-2 mt-3 rounded-md bg-purple-200 text-purple-800 font-semibold hover:bg-purple-300 transition cursor-pointer">
          Already Registered?Login
        </button>
      </Link>
      </div>
    </div>
    </div>
    </div>
  );
  
}

export default LandingScreen;
