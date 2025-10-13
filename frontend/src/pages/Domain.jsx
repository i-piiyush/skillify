import React from 'react'

function Domain() {
    return (
        <div className='w-full h-screen bg-gradient-to-tr    from-white via-green-200 flex-col flex sm:justify-center  items-center '>
            <h3 className='text-center mb-2 sm:mt-0 mt-50'>Step 2 out of 3</h3>
            <div className='w-52 p-2 relative rounded-xl bg-green-100 border-1 border-neutral-500   ' >
                <span className='w-[70%] absolute top-0 left-0 rounded-xl bg-green-400 h-full'></span>
            </div>

            <h1 className='sm:text-[4rem] text-[2.2rem]  leading-10 sm:leading-16 scale-x-95 text-center sm:mt-18 mt-14 font-bold tracking-tight'>Which Domain sparks <br /> yours curiosity?</h1>
            <form className='gap-4 mt-6 sm:mt-8  flex items-center justify-center'>
                <div className="flex sm:max-w-[60%]  flex-wrap gap-3 mt-6 justify-center">
                    <button className="active:scale-95 border-1 border-black px-4 py-1.5 rounded-full bg-pink-200 text-pink-800 font-medium text-sm hover:bg-pink-300 transition-all">
                        Artificial Intelligence
                    </button>
                    <button className="active:scale-95 border-1 border-black px-4 py-1.5 rounded-full bg-green-200 text-green-800 font-medium text-sm hover:bg-green-300 transition-all">
                        Machine Learning
                    </button>
                    <button className="active:scale-95 border-1 border-black px-4 py-1.5 rounded-full bg-blue-200 text-blue-800 font-medium text-sm hover:bg-blue-300 transition-all">
                        Data Science & Analytics
                    </button>
                    <button className="active:scale-95 border-1 border-black px-4 py-1.5 rounded-full bg-red-200 text-red-800 font-medium text-sm hover:bg-red-300 transition-all">
                        Cybersecurity
                    </button>
                    <button className="active:scale-95 border-1 border-black px-4 py-1.5 rounded-full bg-yellow-200 text-yellow-800 font-medium text-sm hover:bg-yellow-300 transition-all">
                        Web Dev.
                    </button>
                    <button className="active:scale-95 border-1 border-black px-4 py-1.5 rounded-full bg-orange-200 text-orange-800 font-medium text-sm hover:bg-orange-300 transition-all">
                        App Dev.
                    </button>
                    <button className="active:scale-95 border-1 border-black px-4 py-1.5 rounded-full bg-gray-200 text-gray-800 font-medium text-sm hover:bg-gray-300 transition-all">
                        Blockchain & Cryptography
                    </button>
                    <button className="active:scale-95 border-1 border-black px-4 py-1.5 rounded-full bg-indigo-200 text-indigo-800 font-medium text-sm hover:bg-indigo-300 transition-all">
                        Operating Systems & System Programming
                    </button>
                    <button className="active:scale-95 border-1 border-black px-4 py-1.5 rounded-full bg-teal-200 text-teal-800 font-medium text-sm hover:bg-teal-300 transition-all">
                        Cloud Computing
                    </button>
                    <button className="active:scale-95 border-1 border-black px-4 py-1.5 rounded-full bg-rose-200 text-rose-800 font-medium text-sm hover:bg-rose-300 transition-all">
                        Database Management System
                    </button>
                </div>
            </form>

        </div>
    )
}

export default Domain