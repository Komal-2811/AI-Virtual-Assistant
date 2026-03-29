import React, { useContext } from 'react'
import { userDataContext } from '../context/userContext'

function Card({ image }) {
    const { serverUrl,
        userData, setUserData, frontendImage, setFrontendImage, backendImage, setBackendImage, selectedImage, setSelectedImage
    } = useContext(userDataContext)
  return (
    <div className= {`w-[70px] h-[140px] lg:w-[150px] lg:h-[250px] bg-[#0000ff12] border-2 border-[#000000e0] rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-950 cursor-pointer hover:border-4 hover:border-amber-50 ${selectedImage==image?"border-4 border-white shadow-2xl shadow-blue-950":null}`}onClick={()=>{
        setSelectedImage(image)
        setBackendImage(null)
        setFrontendImage(null)
    }}>
      <img src={image} className='h-full w-full object-cover rounded-2xl'/>
    </div>
  )
}

export default Card