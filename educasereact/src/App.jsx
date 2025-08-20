import React from 'react'
import LandingScreen from './pages/LandingScreen'
import LoginScreen from './pages/LoginScreen'
import SignUp from './pages/SignUp'
import Profile from './pages/Profile'
import {Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <>
    <Routes>
  <Route path='/' element={<LandingScreen/>}/>
  <Route path='/login' element={<LoginScreen/>}/>
  <Route path='/signup' element={<SignUp/>}/>
  <Route path='/profile' element={<Profile/>}/>
</Routes>
    </>
  )
}

export default App
