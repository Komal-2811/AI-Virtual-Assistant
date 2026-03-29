import React, { useContext, useState } from 'react'
import bg from "../assets/authBg.png"

import { userDataContext } from '../context/userContext'
import axios from "axios"
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom'
function Customize2() {
    const { userData, backendImage, selectedImage, serverUrl, setUserData } = useContext(userDataContext)
    const [assname, setAssname] = useState(userData?.assname || "")

    const [loading,setLoading]=useState(false)
    const navigate = useNavigate()

    const handleUpdateAssistant = async () => {
        setLoading(true)
        try {
            let formData = new FormData()
            formData.append("assistantName", assname)
            if (backendImage) {
                formData.append("assistantImage", backendImage)

            } else {
                formData.append("imageUrl", selectedImage)
            }
            const result = await axios.post(`${serverUrl}/api/user/update`, formData, {
                withCredentials: true
            })
            setLoading(false)
            console.log(result.data)
            setUserData(result.data)
            navigate("/")
        } catch (error) {
            setLoading(false)
            console.log("ERROR:", error.response?.data)
        }
    }

    return (
        <div className='flex flex-col justify-center items-center w-full h-[100vh] 'style={{ backgroundImage: `url(${bg})` }}>
            <IoIosArrowRoundBack  className='absolute top-[30px] left-[30px] text-black  text-6xl cursor-pointer' onClick={()=>navigate("/customize")}/>
            <h1 className='text-black font-semibold text-[30px] text-center p-[20px] mb-[40px] '>Enter your <span className='text-blue-950 font-bold'>Assistant Name</span></h1>
            <input type='text' placeholder='Ex - Clera' className='w-[30%] max-w-[600px] h-[60px] outline-none border-2 border-black bg-transparent text-black placeholder-black px-[20px] py-[10px] rounded-full text-[19px] font-semibold ' required onChange={(e) => setAssname(e.target.value)} value={assname} />
            {assname &&
                <button className='min-w-[300px] h-[60px] bg-black rounded-full text-white font-semibold text-[19px] mt-[30px] cursor-pointer' disabled={loading} onClick={() => {
                    handleUpdateAssistant()
                }}>{!loading?"Finally, Create your Assistant":"Loading"}</button>}

        </div>
    )
}

export default Customize2
