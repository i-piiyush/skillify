import React, { useState } from 'react';

function Level() {
    const [selected, setSelected] = useState('Noob');

    const levels = [
        {
            id: 'Noob',
            title: 'Noob',
            desc: 'New to coding, learning the basics',
        },
        {
            id: 'Grinder',
            title: 'Grinder',
            desc: 'Practicing coding, solving challenges daily.',
        },
        {
            id: 'Legend',
            title: 'Legend',
            desc: 'Skilled, confident, but wanted to be more efficient',
        },
    ];

    return (
        <div className="w-full h-screen bg-gradient-to-tr from-white via-green-200 flex flex-col sm:justify-center items-center">
            <h3 className="text-center mb-2 sm:mt-0 mt-10">Step 2 out of 3</h3>

            {/* Progress Bar */}
            <div className="w-52 p-2 relative rounded-xl bg-green-100 border border-neutral-500">
                <span className="w-[70%] absolute top-0 left-0 rounded-xl bg-green-400 h-full"></span>
            </div>

            <h1 className="sm:text-[4rem] text-[2.2rem] leading-10 sm:leading-[4rem] scale-x-95 text-center sm:mt-18 mt-14 font-bold tracking-tight">
                How far are you <br /> in coding?
            </h1>

            <form className="gap-4 mt-6 sm:mt-8 flex items-center justify-center w-full">
                <div className="grid sm:grid-cols-3 grid-cols-1 h-full w-full max-w-5xl gap-6 p-6">
                    {levels.map((level) => {
                        const isSelected = selected === level.id;
                        return (
                            <div
                                key={level.id}
                                onClick={() => setSelected(level.id)}
                                className={`flex flex-col justify-between rounded-xl p-6 shadow-md cursor-pointer transition-all duration-300 border-2 
                  ${isSelected
                                        ? 'bg-green-400 text-white border-transparent scale-105'
                                        : 'border-green-400 text-black hover:border-black'
                                    }`}
                            >
                                <div>
                                    <h2 className="text-2xl font-semibold mb-2">{level.title}</h2>
                                    <p className="text-sm font-normal">{level.desc}</p>
                                </div>

                                {/* Radio Circle Indicator */}

                            </div>
                        );
                    })}
                </div>
            </form>

            {/* Optional Display of Selected */}
            <p className="mt-4 text-lg font-medium">
                Selected Level: <span className="text-green-600">{selected}</span>
            </p>
        </div>
    );
}

export default Level;
