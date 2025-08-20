import React from 'react'
import { Link } from 'react-router-dom'

const LoginScreen = () => {
  return (
     <div className="min-h-screen flex flex-col items-center justify-center bg-white gap-6">
      {/* Card */}
      <div className="w-[370px] min-h-[85vh] bg-gray-50 shadow-md rounded-lg p-6 flex flex-col justify-start">
        
     <div className="text-left">
            <h1 className="text-2xl font-bold text-gray-900 mb-2 w-50">
              Signin to your PopX account
            </h1>
            <p className="text-gray-500 text-sm mb-6 w-60">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            </p>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-violet-700">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter email address"
                  className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-violet-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-violet-700">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Enter password"
                  className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-violet-600"
                />
              </div>
               <Link to='/profile'>
              <button
                type="submit"
                className="w-full py-3 rounded-md  bg-violet-500 hover:bg-violet-600 text-white cursor-pointer">
                Login
              </button>
              </Link>
              
            </form>
          </div>
          </div>
          </div>
  )
}

export default LoginScreen
