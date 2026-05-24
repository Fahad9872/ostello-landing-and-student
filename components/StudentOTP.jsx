import React from 'react';
import Image from 'next/image';
import banner from '../assets/Pages/SinghUp/Login.png';
import loginIcon from '../assets/Pages/SinghUp/loginIcon.png';

const StudentOTP = () => {
    return (
        <div className='absolute h-4/5 w-[90vw] sm:w-[60vw] top-[10vh] left-[5vw] sm:left-[20vw] z-50 bg-white rounded-xl shadow-lg flex'>
            <Image src={banner} height={40} width={40} className='w-1/2 rounded-l-xl' alt="banner" />
            <div className='flex flex-col items-center justify-center w-1/2 p-10'>
                <div className='p-3 border-2 border-gray-300 rounded-md shadow-md'>
                    <Image src={loginIcon} height={28} width={28} alt='login icon' />
                </div>
                <h1 className='text-lg font-bold mt-4'>Verify Your Phone Number</h1>
                <p className='text-sm text-gray-600 mt-2'>Enter The OTP Sent To <span className='font-medium'>+91 7078898984</span></p>

                {/* OTP Input Fields */}
                <div className='flex space-x-2 mt-6'>
                    {Array(4).fill(0).map((_, index) => (
                        <input
                            key={index}
                            type='text'
                            maxLength='1'
                            className='w-12 h-12 text-center border-2 border-gray-300 rounded-md text-lg focus:outline-none focus:border-purple-600'
                        />
                    ))}
                </div>

                <p className='text-sm text-gray-600 mt-3'>Didn’t get a code? <span className='text-purple-600 cursor-pointer font-medium'>Click to resend.</span></p>

                <button className='bg-purple-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-purple-700 transition duration-300 mt-5 w-full'>
                    Verify OTP
                </button>
            </div>
        </div>
    );
};

export default StudentOTP;
