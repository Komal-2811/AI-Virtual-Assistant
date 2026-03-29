import React, { useContext, useRef, useState } from 'react'
import { RiMenuFoldFill } from "react-icons/ri";
import { FaRegWindowClose } from "react-icons/fa";
import { userDataContext } from '../context/userContext'
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import axios from 'axios';
import aiImg from "../assets/user1.gif"
import userImg from "../assets/user.gif"
import bg from "../assets/authBg.png"
import user2Img from "../assets/user2.gif"




function Home() {
    const { userData, serverUrl, setUserData, getGeminiResponse } = useContext(userDataContext)
    const navigate = useNavigate()
    const [listening, setListening] = useState(false)

    const [userText, setUserText] = useState("")
    const [aiText, setAiText] = useState("")

    const isSpeakingRef = useRef(false)
    const recognitionRef = useRef(null)
    const isRecognizingRef = useRef(false)
    const [ham, setHam] = useState(false)
    const synth = window.speechSynthesis

    const handleLogOut = async () => {
        try {
            const result = await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true })
            setUserData(null)
            navigate("/signin")
        } catch (error) {
            setUserData(null)
            console.log(error)

        }
    }

    const startRecognition = () => {
        if (!isSpeakingRef.current && !isRecognizingRef.current) {
            try {
                recognitionRef.current?.start();
                console.log("rec requested to start");
            } catch (error) {
                if (!error.message.includes("start")) {
                    console.error("recognition error");
                }
            }
        }
    }

    //speak function-convert text to speech
    const speak = (text) => {
        if (!text) return;

        const utterance = new SpeechSynthesisUtterance(text);

        //for hindi speech
        utterance.lang = 'hi-IN';
        const voices = window.speechSynthesis.getVoices()
        const hindiVoice = voices.find(v => v.lang === 'hi-IN');
        if (hindiVoice) {
            utterance.voice = hindiVoice;
        }


        isSpeakingRef.current = true

        // utterance.onstart = () => console.log("Speaking started");
        utterance.onend = () => {
            console.log("Speaking ended");
            setAiText("")
            isSpeakingRef.current = false
            setTimeout(() => {
                startRecognition();//race condition avoid by delay 
            }, 800);
        }
        // utterance.onerror = (e) => console.log("Speech error:", e);

        synth.cancel();//previous speech closed
        synth.speak(utterance);
    };

    //handle command function for different tabs
    const handleCommand = (data) => {
        const { type, userInput, response } = data;
        speak(response);
        if (type === 'google_search') {
            const query = encodeURIComponent(userInput);
            window.open(`https://www.google.com/search?q=${query}`, '_blank');
        }

        if (type === 'calculator_open') {
            window.open('https://www.google.com/search?q=calculator', '_blank');
        }

        if (type === 'instagram_open') {
            window.open('https://www.instagram.com/', '_blank');
        }

        if (type === 'facebook_open') {
            window.open('https://www.facebook.com/', '_blank');
        }

        if (type === 'weather_show') {
            window.open('https://www.google.com/search?q=weather', '_blank');
        }

        if (type === 'youtube_search' || type === 'youtube_play') {
            const query = encodeURIComponent(userInput);
            window.open(`https://www.youtube.com/results?search_query=${query}`, '_blank');
        }
    }

    const fastCommands = (text) => {
        text = text.toLowerCase();

        if (text.includes("youtube")) {
            speak("Opening YouTube");
            window.location.href = "https://www.youtube.com";
            return true;
        }

        if (text.includes("google")) {
            speak("Opening Google");
            window.location.href = "https://www.google.com";
            return true;
        }

        if (text.includes("instagram")) {
            speak("Opening Instagram");
            window.location.href = "https://www.instagram.com";
            return true;
        }

        return false;
    };


    //Web speech (already built in JS)-speech to tex
    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
        const recognition = new SpeechRecognition();
        recognition.continuous = true
        recognition.lang = 'en-US'
        recognition.interimResults = false;
        recognitionRef.current = recognition

        let isMounted = true;//flag to avoid setstate on unmounted component

        //start rec after 1 sec delay only if comppnent still mounted
        const startTimeout = setTimeout(() => {
            if (isMounted && !isSpeakingRef.current && !isRecognizingRef.current) {
                try {
                    recognition.start()
                    console.log("recognition requested to start")
                } catch (error) {
                    if (error.name !== "InvalidStateError") {
                        console.error("start error ", error)
                    }
                }
            }
        }, 1000);


        recognition.onstart = () => {

            isRecognizingRef.current = true;
            setListening(true);
        };
        recognition.onend = () => {
            isRecognizingRef.current = false;
            setListening(false);
            if (isMounted && !isSpeakingRef.current) {
                setTimeout(() => {
                    if (isMounted) {
                        try {
                            recognition.start();
                            console.log("rec restarted")
                        } catch (error) {
                            if (error.name !== "InvalidStateError") {
                                console.error("start error ", error)
                            }
                        }
                    }
                }, 800)//delay avoid rapid loop
            }
        };

        recognition.onerror = (e) => {
            console.warn("Recognition error: ", e.error);
            isRecognizingRef.current = false;
            setListening(false);
            if (e.error !== "aborted" && isMounted && !isSpeakingRef.current) {
                setTimeout(() => {
                    if (isMounted) {
                        try {
                            recognition.start();
                            console.log("rec restarted after error")
                        } catch (error) {
                            if (error.name !== "InvalidStateError") {
                                console.error("start error ", error)
                            }
                        }
                    }
                }, 800);
            }
        };



        recognition.onresult = async (e) => {
            const transcript = e.results[e.results.length - 1][0].transcript.trim()
            console.log("heard: " + transcript)
            if (fastCommands(transcript)) {
                recognition.stop();
                isRecognizingRef.current = false;
                setListening(false);
                return;
            }

            if (userData?.assistantName &&
                transcript.toLowerCase().includes(userData.assistantName.toLowerCase())) {
                setAiText("")
                setUserText(transcript)
                //setAiText("Thinking...");
                recognition.stop();
                isRecognizingRef.current = false;
                setListening(false)
                setAiText("Thinking...");

                const promise = getGeminiResponse(transcript);

                promise.then((data) => {
                    if (!data) {
                        setAiText("Server busy, try again");
                        return;
                    }
                    handleCommand(data);
                    setAiText(data.response);
                });
                // const data = await getGeminiResponse(transcript)
                // console.log(data)
                // handleCommand(data)
                // setAiText(data.response)
                setUserText("")
                //speak(data.response); // SPEAK
            }
        }


        const greeting = new SpeechSynthesisUtterance(`Hello ${userData.name}, what can I help you with?`);
        greeting.lang = 'hi-IN';

        window.speechSynthesis.speak(greeting);


        return () => {
            isMounted = false;
            clearTimeout(startTimeout);
            recognition.stop();
            setListening(false);
            isRecognizingRef.current = false;
        };

    }, [])

    return (
        <div className='flex flex-col justify-center items-center w-full h-[100vh]  gap-[15px] overflow-hidden' style={{ backgroundImage: `url(${bg})` }}>
            <RiMenuFoldFill className='lg:hidden text-black absolute top-[20px] right-[20px] w-[30px] h-[30px]' onClick={() => setHam(true)} />


            <div className={`absolute lg:hidden top-0 w-full h-full bg-[#0000003f] backdrop-blur-lg p-[20px] flex flex-col gap-[20px] items-start ${ham ? "translate-x-0" : "translate-x-full"} transition-transform`}>
                <FaRegWindowClose className=' text-black absolute top-[20px] right-[20px] w-[30px] h-[30px]' onClick={() => setHam(false)} />
                <button className='min-w-[150px] h-[60px] bg-black rounded-full text-white font-semibold text-[19px]  cursor-pointer' onClick={handleLogOut}>
                    Log Out
                </button>

                <button className='min-w-[150px] h-[60px] bg-black rounded-full text-white font-semibold text-[19px]  px-[20px] py-[10px] cursor-pointer' onClick={() => navigate("/customize")} >
                    Customize Your Assistant

                </button>
                <div className='w-full h-[2px] bg-gray-950'></div>
                <h1 className='text-black font-semibold text-[19px]'>History</h1>
                <div className='w-full max-h-[60vh] gap-[20px]overflow-auto  flex flex-col items-start overflow-y-auto'>
                    {userData.history?.map((his, index) => (
                        <span key={index} className='text-gray-900 text-[18px] truncate  '>
                            {his}
                        </span>
                    ))}
                </div>
            </div>

            <button className='min-w-[150px] h-[60px] bg-black rounded-full text-white font-semibold text-[19px] mt-[30px] absolute hidden lg:block top-[20px] right-[20px] cursor-pointer' onClick={handleLogOut}>
                Log Out
            </button>

            <button className='min-w-[150px] h-[60px] bg-black rounded-full text-white font-semibold text-[19px] absolute hidden lg:block  top-[100px] right-[20px] mt-[30px] px-[20px] py-[10px] cursor-pointer' onClick={() => navigate("/customize")} >
                Customize Your Assistant

            </button>

            <div className='w-[300px] h-[400px] flex justify-center items-center overflow-hidden  rounded-4xl shadow-lg'>
                <img src={userData?.assistantImage} alt='' className='h-full object-cover ' />

            </div>
            <h1 className='text-black text-[22px] font-semibold'>I'm {userData?.assistantName}</h1>
            {!aiText && <img src={user2Img} alt='' className='w-[200px] h-[200px] object-cover  rounded-full' />}
            {aiText && <img src={aiImg} alt='' className='w-[200px] h-[200px] object-cover  rounded-full' />}

            <h1 className='text-black text-[20px] font-semibold text-wrap'>{userText ? userText : aiText ? aiText : null}</h1>
        </div>
    )
}

export default Home
