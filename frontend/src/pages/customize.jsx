import React, { useContext, useRef, useState } from 'react'
import { IoIosArrowRoundBack } from "react-icons/io";
import bg from "../assets/authBg.png"

import customize2 from './customize2.jsx';
import { FaImagePortrait } from "react-icons/fa6"; import Card from '../components/Card.jsx'
import image1 from '../assets/image1.png'
import image2 from '../assets/image2.png'
import image3 from '../assets/image3.png'
import image4 from '../assets/image4.png'
import image5 from '../assets/image5.png'
import image6 from '../assets/image6.png'
import image7 from '../assets/image7.png'
import image8 from '../assets/image8.png'
import image9 from '../assets/image9.png'
import image10 from '../assets/image10.png'
import image11 from '../assets/image11.png'
import { userDataContext } from '../context/userContext.jsx';
import { useNavigate } from 'react-router-dom';


function Customize() {
    const { serverUrl,
        userData, setUserData, frontendImage, setFrontendImage, backendImage, setBackendImage, selectedImage, setSelectedImage
    } = useContext(userDataContext)
    const navigate = useNavigate()
    const handleImage = (e) => {
        const file = e.target.files[0]
        setBackendImage(file)
        setFrontendImage(URL.createObjectURL(file))
    }

    //use wrap of input image
    const inputImage = useRef()


    return (
        <div className='flex flex-col justify-center items-center w-full h-[100vh] ' style={{ backgroundImage: `url(${bg})` }}>
            <IoIosArrowRoundBack className='absolute top-[30px] left-[30px] text-black  text-6xl cursor-pointer' onClick={() => navigate("/")} />
            <h1 className='text-black font-semibold text-[30px] text-center p-[20px] mb-[40px] '>Select your <span className='text-blue-900 font-bold'>Assistant Image</span></h1>
            <div className='w-full max-w-[900px] gap-[20px] flex justify-center items-center flex-wrap'>
                <Card image={image1} />
                <Card image={image2} />
                <Card image={image3} />
                <Card image={image5} />
                <Card image={image6} />
                <Card image={image7} />
                <Card image={image11} />
                <div className={`w-[70px] h-[140px] lg:w-[150px] lg:h-[250px] bg-[#0000ff12] border-2 border-[#000000e0] rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-950 cursor-pointer hover:border-4 hover:border-amber-50 flex items-center justify-center ${selectedImage == "input" ? "border-4 border-white shadow-2xl shadow-blue-950" : null}`} onClick={() => {
                    inputImage.current.click()
                    setSelectedImage("input")
                }}>
                    {!frontendImage && <FaImagePortrait className='text-white w-[25px] h-[25px]' />}
                    {frontendImage && <img src={frontendImage} className='h-full object-cover' />}

                </div>
                <input type='file' accept='image/*' ref={inputImage} hidden onChange={handleImage} />
            </div>
            {selectedImage && <button className='min-w-[150px] h-[60px] bg-black rounded-full text-white font-semibold text-[19px] mt-[30px] cursor-pointer' onClick={() => navigate("/customize2")}>Next</button>}

        </div>
    )
}

export default Customize
