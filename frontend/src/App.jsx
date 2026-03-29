import React, { useContext } from 'react'
import { Route, Routes,Navigate } from 'react-router-dom'
import Signup from './pages/signup.jsx'
import Signin from './pages/signin.jsx'
import Customize from './pages/customize.jsx'
import { userDataContext } from './context/userContext.jsx'
import Home from './pages/Home.jsx'
import  Customize2 from './pages/customize2.jsx'

function App() {
  const{userData,setUserData}=useContext(userDataContext)
  return (
    <Routes>
      <Route path='/' element={(userData?.assistantImage && userData?.assistantName)?<Home/>:<Navigate to={"/customize"}/>}/>
      <Route path='/signup' element={!userData?<Signup />:<Navigate to={"/"}/>} />
      <Route path='/signin' element={!userData?<Signin />:<Navigate to={"/"}/>} />
      <Route path='/customize' element={userData?<Customize/>:<Navigate to={"/signup"}/>}/>
      <Route path='/customize2' element={userData?<Customize2/>:<Navigate to={"/signup"}/>}/>
    </Routes>
  )
}

export default App