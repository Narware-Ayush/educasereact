import React from 'react'
import { Link } from 'react-router-dom'

const SignUp = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white gap-6">
      {/* Card */}
      <div className="w-[370px] min-h-[85vh] bg-gray-50 shadow-md rounded-lg p-6 flex flex-col justify-start">

        <div className="text-left">
            <h1  className=" text-2xl font-bold text-gray-900 mb-6 w-45">
              Create your PopX account
            </h1>

            <form className="space-y-3">
              <div>
                <label className="block text-sm font-semibold text-violet-700">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter full name"
                  className="w-full mt-1 px-3 py-1 border rounded-md  "
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-violet-700">
                  Phone number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter phone number"
                  className="w-full mt-1 px-3 py-1 border rounded-md  "
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-violet-700">
                  Email address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="Enter email"
                  className="w-full mt-1 px-3 py-1 border rounded-md "
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-violet-700">
                  Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  placeholder="Enter password"
                  className="w-full mt-1 px-3 py-1 border rounded-md "
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-violet-700">
                  Company name
                </label>
                <input
                  type="text"
                  placeholder="Enter company name"
                  className="w-full mt-1 px-3 py-1 border rounded-md "
                />
              </div>

              {/* Radio Buttons */}
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">
                  Are you an Agency? <span className="text-red-500">*</span>
                </p>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2">
                    <input defaultChecked="true" type="radio" name="agency" value="yes" className="text-violet-600" />
                    Yes
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="agency" value="no" className="text-violet-600" />
                    No
                  </label>
                </div>
              </div>
                <Link to='/profile'>
              <button
                type="submit"
                className="w-full py-2 rounded-md bg-violet-600 hover:bg-violet-700 text-white font-semibold"
              >
                Create Account
              </button>
              </Link>
            </form>
          </div>
        
        </div>

      </div>
  )
}

export default SignUp
