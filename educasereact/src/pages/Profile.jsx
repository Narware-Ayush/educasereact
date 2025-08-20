import React from 'react'

const Profile = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white gap-6">
      {/* Card */}
      <div className="w-[370px] min-h-[85vh] bg-gray-50 shadow-md rounded-lg p-6 flex flex-col justify-start">

<div className="text-left">
            <h1 className="text-xl font-semibold text-gray-600 mb-3">
              Account Settings
            </h1>

            <div className="bg-gray-100 p-4 rounded-md flex items-center gap-4 mb-4">
              <img
                src="https://pics.craiyon.com/2023-11-28/OuongW6RSMmHT11ldKktPw.webp"
                alt="profile"
                className="w-16 h-16 rounded-full"
              />
              <img className='w-5 rounded-full ml-[-10%] mb-[-12%]' src="https://png.pngtree.com/png-clipart/20190705/original/pngtree-blue-camera-button-cirlce-png-image_4255760.jpg" alt="" />
              <div>
                <p className="font-bold text-gray-800">Ayush Narware</p>
                <p className="text-gray-600 text-sm">ayushnarware3@gmail.com</p>
              </div>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo quia rerum reprehenderit officia provident odio, odit 
            </p>
          </div>
      </div>
      </div>
  )
}

export default Profile
