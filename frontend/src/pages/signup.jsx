import React, { useContext, useState } from 'react'
import bg from "../assets/authBg.png"
import { IoEye } from "react-icons/io5";
import { IoEyeOff } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import { userDataContext } from '../context/userContext.jsx';
import axios from "axios"
function Signup() {
    const [showPassword, setShowPassword] = useState(false)
    const { serverUrl,userData,setUserData } = useContext(userDataContext)
    const navigate = useNavigate()
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [err, setErr] = useState("")
    const [loading, setLoading] = useState(false)

    const handleSignUp = async (e) => {
        e.preventDefault()
        setErr("")
        setLoading(true)
        try {
            let result = await axios.post(`${serverUrl}/api/auth/signup`, {
                name, email, password
            }, { withCredentials: true })
            setUserData(result.data)
            setLoading(false)
            navigate("/customize")
        } catch (error) {
            setUserData(null)
            setLoading(false)
            setErr(error.response.data.message)
        }
    }


    return (
        <div className='w-full h-screen bg-cover bg-pink-100  bg-center flex justify-center items-center' style={{ backgroundImage: `url(${bg})` }} >
            <form className='w-[90%] h-[500px] max-w-[440px] bg-[#00000006] backdrop-blur shadow-lg shadow-blue-950 flex flex-col items-center justify-center gap-[20px] px-[20px]' onSubmit={handleSignUp}>
                <h1 className='text-black text-[30px] font-semibold mb-[30px]'>Register to <span className='text-blue-900 font-bold'>Virtual Assistant</span></h1>
                <input type='text' placeholder='Enter username' className='w-full h-[60px] outline-none border-2 border-black bg-transparent text-black placeholder-gray-500 px-[20px] py-[10px] rounded-full text-[18px]' required onChange={(e) => setName(e.target.value)} value={name} />
                <input type='email' placeholder='Email' className='w-full h-[60px] outline-none border-2 border-black bg-transparent text-black placeholder-gray-500 px-[20px] py-[10px] rounded-full text-[18px]' required onChange={(e) => setEmail(e.target.value)} value={email} />
                <div className='w-full h-[60px]  border-2 border-black bg-transparent text-black relative rounded-full text-[18px]'>
                    <input type={showPassword ? "text" : "password"} placeholder='Password' className='h-full w-full rounded-full outline-none bg-transparent placeholder-gray-500 px-[20px] py-[10px]' required onChange={(e) => setPassword(e.target.value)} value={password} />
                    {!showPassword && <IoEye className='absolute top-[18px] right-[20px] text-[black] w-[25px] h-[25px] cursor-pointer' onClick={() => setShowPassword(true)} />}
                    {showPassword && <IoEyeOff className='absolute top-[18px] right-[20px] text-[black] w-[25px] h-[25px] cursor-pointer' onClick={() => setShowPassword(false)} />}
                </div>
                {err.length > 0 && <p className='text-red-500 text-[17px]'>
                    *{err}
                </p>}
                <button className='min-w-[150px] h-[60px] bg-black rounded-full text-white font-semibold text-[19px] mt-[30px]' disabled={loading}>
                    {loading?"Loading...":"Sign Up"}
                </button>

                <p className='text-[black] text-[18px] cursor-pointer' onClick={() => navigate("/signin")}>Already have an account ? <span className='text-blue-600'>Sign In</span></p>
            </form>
        </div>
    )
}

export default Signup
//bg-contain bg-no-repeat