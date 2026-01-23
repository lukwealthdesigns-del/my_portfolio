import React from 'react';
import { useTheme } from '../context/ThemeContext';

function About() {
    const { isDarkMode } = useTheme();

    return(
        <section className={`p-4 sm:p-6 lg:p-8 xl:p-10 ${isDarkMode ? 'bg-gradient-to-br from-black via-gray-900 to-black' : 'bg-gradient-to-br from-white via-blue-50 to-white'}`} id="about">
            <div className={`max-w-7xl mx-auto ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                <h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl text-center mb-4 sm:mb-5">
                    About <span className={`${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} bg-clip-text text-transparent`}>Me</span>
                </h2>
                <p className={`text-center mb-8 sm:mb-12 lg:mb-16 xl:mb-20 max-w-3xl mx-auto px-4 sm:px-0 text-sm sm:text-base lg:text-lg leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    I'm an AI Developer dedicated to transforming ideas into intelligent digital solutions. I specialize in developing AI-powered applications and leveraging data to drive innovation. I love solving complex problems, exploring new technologies, and building systems that automate processes, improve decision-making, and enhance user experience. My mission is to create AI that is simple, powerful, and meaningful.
                </p>
                
                <div className='grid grid-cols-1 gap-8 sm:gap-10 lg:gap-12 xl:grid-cols-2'>
                    <div className="flex flex-col items-center xl:items-start justify-center gap-6 sm:gap-8 order-2 xl:order-1">
                        <p className={`text-center xl:text-justify text-sm sm:text-base lg:text-lg max-w-2xl xl:max-w-none mx-auto xl:mx-0 px-4 sm:px-0 leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            My journey has equipped me with strong foundations in Python, JavaScript, React, and 
                            backend development. I'm now channeling this expertise into building intelligent 
                            systems that can learn, adapt, and solve complex problems.
                        </p>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 w-full max-w-md sm:max-w-none mt-6 sm:mt-8 lg:mt-10">
                            <div className="relative group flex flex-col items-center justify-center text-center text-white px-4 sm:px-6 lg:px-8 py-4 sm:py-5 rounded-xl cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
                                <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-xl opacity-90`}></div>
                                <div className="relative z-10">
                                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold">5+</h3>
                                    <p className="text-xs sm:text-sm lg:text-base mt-1 sm:mt-2 font-medium">Years of Experience in Tech</p>
                                </div>
                            </div>

                            <div className="relative group flex flex-col items-center justify-center text-center text-white px-4 sm:px-6 lg:px-8 py-4 sm:py-5 rounded-xl cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
                                <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-xl opacity-90`}></div>
                                <div className="relative z-10">
                                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold">7+</h3>
                                    <p className="text-xs sm:text-sm lg:text-base mt-1 sm:mt-2 font-medium">Technologies Mastered</p>
                                </div>
                            </div>

                            <div className="relative group flex flex-col items-center justify-center text-center text-white px-4 sm:px-6 lg:px-8 py-4 sm:py-5 rounded-xl cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
                                <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-xl opacity-90`}></div>
                                <div className="relative z-10">
                                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold">100%</h3>
                                    <p className="text-xs sm:text-sm lg:text-base mt-1 sm:mt-2 font-medium">Dedicated to AI Innovation</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className='flex items-center justify-center xl:justify-end order-1 xl:order-2'>
                        <div className='relative group'>
                            <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300 animate-pulse`}></div>
                            
                            <div className={`relative w-64 h-64 sm:w-88 sm:h-88 lg:w-104 lg:h-104 rounded-full flex items-center justify-center shadow-2xl group-hover:shadow-${isDarkMode ? 'blue-400/25' : '[#0a60a4]/25'} transition-all duration-300 group-hover:scale-105`}>
                                <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-full p-3`}>
                                    <div className={`w-full h-full rounded-full ${isDarkMode ? 'bg-gray-900' : 'bg-gray-100'} px-5 py-10 flex items-center justify-center overflow-hidden`}>
                                        <div className="relative w-full h-full animate-spin-slow">
                                            <div className={`absolute top-4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full ${isDarkMode ? 'bg-gray-800' : 'bg-white'} flex items-center justify-center shadow-lg border-2 ${isDarkMode ? 'border-gray-700' : 'border-gray-300'} hover:scale-110 transition-transform duration-300`}>
                                                <img 
                                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" 
                                                    alt="React" 
                                                    className="w-14 h-14"
                                                />
                                            </div>

                                            <div className={`absolute top-12 right-12 w-20 h-20 rounded-full ${isDarkMode ? 'bg-gray-800' : 'bg-white'} flex items-center justify-center shadow-lg border-2 ${isDarkMode ? 'border-gray-700' : 'border-gray-300'} hover:scale-110 transition-transform duration-300`}>
                                                <img 
                                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" 
                                                    alt="HTML5" 
                                                    className="w-14 h-14"
                                                />
                                            </div>

                                            <div className={`absolute bottom-12 right-12 w-20 h-20 rounded-full ${isDarkMode ? 'bg-gray-800' : 'bg-white'} flex items-center justify-center shadow-lg border-2 ${isDarkMode ? 'border-gray-700' : 'border-gray-300'} hover:scale-110 transition-transform duration-300`}>
                                                <img 
                                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" 
                                                    alt="CSS3" 
                                                    className="w-14 h-14"
                                                />
                                            </div>

                                            <div className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-20 h-20 rounded-full ${isDarkMode ? 'bg-gray-800' : 'bg-white'} flex items-center justify-center shadow-lg border-2 ${isDarkMode ? 'border-gray-700' : 'border-gray-300'} hover:scale-110 transition-transform duration-300`}>
                                                <img 
                                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" 
                                                    alt="JavaScript" 
                                                    className="w-14 h-14"
                                                />
                                            </div>

                                            <div className={`absolute bottom-12 left-12 w-20 h-20 rounded-full ${isDarkMode ? 'bg-gray-800' : 'bg-white'} flex items-center justify-center shadow-lg border-2 ${isDarkMode ? 'border-gray-700' : 'border-gray-300'} hover:scale-110 transition-transform duration-300`}>
                                                <img 
                                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" 
                                                    alt="Python" 
                                                    className="w-14 h-14"
                                                />
                                            </div>

                                            <div className={`absolute top-12 left-12 w-20 h-20 rounded-full ${isDarkMode ? 'bg-gray-800' : 'bg-white'} flex items-center justify-center shadow-lg border-2 ${isDarkMode ? 'border-gray-700' : 'border-gray-300'} hover:scale-110 transition-transform duration-300`}>
                                                <img 
                                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" 
                                                    alt="Figma" 
                                                    className="w-14 h-14"
                                                />
                                            </div>
                                        </div>

                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="text-center">
                                                <div className={`text-xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Tech Stack</div>
                                                <div className={`w-16 h-1 ${isDarkMode ? 'bg-blue-400' : 'bg-[#0a60a4]'} mx-auto rounded-full`}></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 max-w-4xl mx-auto">
                    <div className="relative group p-6 sm:p-8 rounded-2xl transition-all duration-300 hover:scale-105">
                        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-2xl opacity-20 blur-sm`}></div>
                        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-2xl opacity-10`}></div>
                        <div className={`absolute inset-[1px] ${isDarkMode ? 'bg-gray-900' : 'bg-white'} rounded-2xl`}></div>
                        
                        <div className="relative z-10">
                            <h3 className={`text-lg sm:text-xl font-semibold mb-3 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                                <div className={`w-2 h-2 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-full`}></div>
                                My Passion
                            </h3>
                            <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} text-sm sm:text-base`}>
                                Creating AI solutions that make a real impact on people's lives and transform industries through innovation.
                            </p>
                        </div>
                    </div>

                    <div className="relative group p-6 sm:p-8 rounded-2xl transition-all duration-300 hover:scale-105">
                        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-2xl opacity-20 blur-sm`}></div>
                        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-2xl opacity-10`}></div>
                        <div className={`absolute inset-[1px] ${isDarkMode ? 'bg-gray-900' : 'bg-white'} rounded-2xl`}></div>
                        
                        <div className="relative z-10">
                            <h3 className={`text-lg sm:text-xl font-semibold mb-3 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                                <div className={`w-2 h-2 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-full`}></div>
                                Current Focus
                            </h3>
                            <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} text-sm sm:text-base`}>
                                Mastering machine learning algorithms and neural networks to build next-generation AI applications.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes spin-slow {
                    from {
                        transform: rotate(0deg);
                    }
                    to {
                        transform: rotate(360deg);
                    }
                }

                .animate-spin-slow {
                    animation: spin-slow 20s linear infinite;
                }

                .sm\\:w-88 {
                    width: 22rem;
                }
                .sm\\:h-88 {
                    height: 22rem;
                }
                .lg\\:w-104 {
                    width: 26rem;
                }
                .lg\\:h-104 {
                    height: 26rem;
                }
            `}</style>
        </section>
    )
}

export default About;