import React from 'react'

function Home() {
    return (
        <div className='w-full h-screen bg-gradient-to-tr    from-white via-green-200 flex-col flex sm:justify-center  items-center '>
            <h3 className='text-center mb-2 sm:mt-0 mt-50'>Step 1 out of 3</h3>
            <div className='w-52 p-2 relative rounded-xl bg-green-100 border-1 border-neutral-500   ' >
                <span className='w-[70%] absolute top-0 left-0 rounded-xl bg-green-400 h-full'></span>
            </div>

            <h1 className='sm:text-[4rem] text-[2.2rem]  leading-10 sm:leading-16 scale-x-95 text-center sm:mt-18 mt-14 font-bold tracking-tight'>What's your preferred <br /> learning language?</h1>
            <form className='gap-4 mt-6 sm:mt-8  flex items-center justify-center'>
                <button className='px-8 font-md py-2 bg-green-400 text-neutral-100 border-2 border-green-400 rounded-2xl active:scale-95'>English</button><button className='px-10 font-md py-2 bg-green-100 text-black border-2 border-green-500 rounded-2xl active:scale-95'>हिंदी</button>
            </form>

        </div>

    )
}

export default Home