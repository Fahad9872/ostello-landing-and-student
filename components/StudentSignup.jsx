import React from 'react';
import Image from 'next/image';
import banner from '../assets/Pages/SinghUp/Login.png';
import loginIcon from '../assets/Pages/SinghUp/loginIcon.png';

const StudentSignup = () => {
    return (
        <div className='absolute h-4/5 w-[90vw] sm:w-[60vw] top-[10vh] left-[5vw] sm:left-[20vw] z-50 bg-white rounded-xl shadow-lg flex overflow-hidden'>
            <Image src={banner} height={40} width={40} className='w-1/2 rounded-l-xl' alt="banner" />

            <div className='flex flex-col items-center pt-12 w-1/2 px-8'>
                <div className="p-3 border-2 border-gray-200 rounded-full shadow-md mb-6">
                    <Image src={loginIcon} height={28} width={28} alt="img" />
                </div>
                <h1 className='text-lg font-bold text-gray-800'>Sign Up for an Account</h1>
                <h1 className='font-medium text-sm text-gray-500 text-center'>Join us by entering your details below.</h1>

                <div className='pt-5 w-full'>
                    <div className='mb-4'>
                        <h1 className='font-semibold text-sm mb-1'>Email</h1>
                        <input type='email' placeholder='Enter your email' className='w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none' />
                    </div>
                    <div className='mb-4'>
                        <h1 className='font-semibold text-sm mb-1'>Name</h1>
                        <input type='text' placeholder='Enter your name' className='w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none' />
                    </div>
                    <div className='mb-4'>
                        <h1 className='font-semibold text-sm mb-1'>Phone Number</h1>
                        <input type='tel' placeholder='Enter your phone number' className='w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none' />
                    </div>
                    <button className="bg-purple-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-purple-700 transition duration-300 w-full font-semibold">Sign Up</button>
                    <h1 className='font-medium text-xs text-center mt-3 text-gray-600'>Already have an account? <button className='text-purple-600 font-semibold hover:underline'>Login</button></h1>
                </div>
            </div>
        </div>
    );
};

export default StudentSignup;
