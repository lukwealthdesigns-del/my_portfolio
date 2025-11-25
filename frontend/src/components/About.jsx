function About() {
    return(
        <section className="p-4 sm:p-6 lg:p-8 xl:p-10 bg-gradient-to-br from-black via-gray-900 to-black" id="about">
            <div className="text-white max-w-7xl mx-auto">
                <h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl text-center mb-4 sm:mb-5">
                    About <span className="bg-gradient-to-r from-green-400 to-green-700 bg-clip-text text-transparent">Me</span>
                </h2>
                <p className="text-center mb-8 sm:mb-12 lg:mb-16 xl:mb-20 max-w-3xl mx-auto px-4 sm:px-0 text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed">
                    I’m an AI Developer dedicated to transforming ideas into intelligent digital solutions. I specialize in developing AI-powered applications and leveraging data to drive innovation. I love solving complex problems, exploring new technologies, and building systems that automate processes, improve decision-making, and enhance user experience. My mission is to create AI that is simple, powerful, and meaningful.
                </p>
                
                <div className='grid grid-cols-1 gap-8 sm:gap-10 lg:gap-12 xl:grid-cols-2'>
                    {/* Left Column - Content & Stats */}
                    <div className="flex flex-col items-center xl:items-start justify-center gap-6 sm:gap-8 order-2 xl:order-1">
                        <p className="text-center xl:text-justify text-sm sm:text-base lg:text-lg max-w-2xl xl:max-w-none mx-auto xl:mx-0 px-4 sm:px-0 text-gray-300 leading-relaxed">
                            My journey has equipped me with strong foundations in Python, JavaScript, React, and 
                            backend development. I'm now channeling this expertise into building intelligent 
                            systems that can learn, adapt, and solve complex problems.
                        </p>
                        
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 w-full max-w-md sm:max-w-none mt-6 sm:mt-8 lg:mt-10">
                            {/* Stat 1 */}
                            <div className="relative group flex flex-col items-center justify-center text-center text-white px-4 sm:px-6 lg:px-8 py-4 sm:py-5 rounded-xl cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
                                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-xl opacity-90"></div>
                                <div className="relative z-10">
                                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold">5+</h3>
                                    <p className="text-xs sm:text-sm lg:text-base mt-1 sm:mt-2 font-medium">Years of Experience in Tech</p>
                                </div>
                            </div>

                            {/* Stat 2 */}
                            <div className="relative group flex flex-col items-center justify-center text-center text-white px-4 sm:px-6 lg:px-8 py-4 sm:py-5 rounded-xl cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
                                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-xl opacity-90"></div>
                                <div className="relative z-10">
                                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold">7+</h3>
                                    <p className="text-xs sm:text-sm lg:text-base mt-1 sm:mt-2 font-medium">Technologies Mastered</p>
                                </div>
                            </div>

                            {/* Stat 3 */}
                            <div className="relative group flex flex-col items-center justify-center text-center text-white px-4 sm:px-6 lg:px-8 py-4 sm:py-5 rounded-xl cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
                                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-xl opacity-90"></div>
                                <div className="relative z-10">
                                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold">100%</h3>
                                    <p className="text-xs sm:text-sm lg:text-base mt-1 sm:mt-2 font-medium">Dedicated to AI Innovation</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Right Column - Perfect Ring Circle Tech Logos */}
                    <div className='flex items-center justify-center xl:justify-end order-1 xl:order-2'>
                        <div className='relative group'>
                            {/* Outer Glow Effect */}
                            <div className='absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300 animate-pulse'></div>
                            
                            {/* Main Circle Container */}
                            <div className='relative w-72 h-72 sm:w-88 sm:h-88 lg:w-104 lg:h-104 rounded-full flex items-center justify-center shadow-2xl group-hover:shadow-green-400/25 transition-all duration-300 group-hover:scale-105'>
                                {/* Gradient Border */}
                                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-full p-3">
                                    <div className="w-full h-full rounded-full bg-gray-900 px-5 py-10 flex items-center justify-center overflow-hidden">
                                        {/* Rotating Logos Ring - Perfect Circle */}
                                        <div className="relative w-full h-full animate-spin-slow">
                                            {/* React Logo - 0° */}
                                            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-gray-800 flex items-center justify-center shadow-lg border-2 border-gray-700 hover:scale-110 transition-transform duration-300">
                                                <img 
                                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" 
                                                    alt="React" 
                                                    className="w-14 h-14"
                                                />
                                            </div>

                                            {/* HTML Logo - 60° */}
                                            <div className="absolute top-12 right-12 w-20 h-20 rounded-full bg-gray-800 flex items-center justify-center shadow-lg border-2 border-gray-700 hover:scale-110 transition-transform duration-300">
                                                <img 
                                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" 
                                                    alt="HTML5" 
                                                    className="w-14 h-14"
                                                />
                                            </div>

                                            {/* CSS Logo - 120° */}
                                            <div className="absolute bottom-12 right-12 w-20 h-20 rounded-full bg-gray-800 flex items-center justify-center shadow-lg border-2 border-gray-700 hover:scale-110 transition-transform duration-300">
                                                <img 
                                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" 
                                                    alt="CSS3" 
                                                    className="w-14 h-14"
                                                />
                                            </div>

                                            {/* JavaScript Logo - 180° */}
                                            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-20 h-20 rounded-full bg-gray-800 flex items-center justify-center shadow-lg border-2 border-gray-700 hover:scale-110 transition-transform duration-300">
                                                <img 
                                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" 
                                                    alt="JavaScript" 
                                                    className="w-14 h-14"
                                                />
                                            </div>

                                            {/* Python Logo - 240° */}
                                            <div className="absolute bottom-12 left-12 w-20 h-20 rounded-full bg-gray-800 flex items-center justify-center shadow-lg border-2 border-gray-700 hover:scale-110 transition-transform duration-300">
                                                <img 
                                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" 
                                                    alt="Python" 
                                                    className="w-14 h-14"
                                                />
                                            </div>

                                            {/* Figma Logo - 300° */}
                                            <div className="absolute top-12 left-12 w-20 h-20 rounded-full bg-gray-800 flex items-center justify-center shadow-lg border-2 border-gray-700 hover:scale-110 transition-transform duration-300">
                                                <img 
                                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" 
                                                    alt="Figma" 
                                                    className="w-14 h-14"
                                                />
                                            </div>
                                        </div>

                                        {/* Center Text */}
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="text-center">
                                                <div className="text-white text-xl font-bold mb-2">Tech Stack</div>
                                                <div className="w-16 h-1 bg-green-400 mx-auto rounded-full"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Floating Elements */}
                            {/* <div className='absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-r from-green-400 to-green-700 rounded-full opacity-70 group-hover:opacity-100 transition-opacity duration-300 animate-bounce'></div>
                            <div className='absolute -bottom-3 -left-3 w-6 h-6 bg-gradient-to-r from-green-400 to-green-700 rounded-full opacity-50 group-hover:opacity-80 transition-opacity duration-300 animate-bounce delay-75'></div>
                            <div className='absolute top-4 -right-6 w-4 h-4 bg-gradient-to-r from-green-400 to-green-700 rounded-full opacity-60 group-hover:opacity-90 transition-opacity duration-300 animate-bounce delay-150'></div> */}
                        </div>
                    </div>
                </div>

                {/* Additional Info Section */}
                <div className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 max-w-4xl mx-auto">
                    {/* Passion Card */}
                    <div className="relative group p-6 sm:p-8 rounded-2xl transition-all duration-300 hover:scale-105">
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-2xl opacity-20 blur-sm"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-2xl opacity-10"></div>
                        <div className="absolute inset-[1px] bg-gray-900 rounded-2xl"></div>
                        
                        <div className="relative z-10">
                            <h3 className="text-lg sm:text-xl font-semibold text-white mb-3 flex items-center gap-2">
                                <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-green-700 rounded-full"></div>
                                My Passion
                            </h3>
                            <p className="text-gray-300 text-sm sm:text-base">
                                Creating AI solutions that make a real impact on people's lives and transform industries through innovation.
                            </p>
                        </div>
                    </div>

                    {/* Focus Card */}
                    <div className="relative group p-6 sm:p-8 rounded-2xl transition-all duration-300 hover:scale-105">
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-2xl opacity-20 blur-sm"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-2xl opacity-10"></div>
                        <div className="absolute inset-[1px] bg-gray-900 rounded-2xl"></div>
                        
                        <div className="relative z-10">
                            <h3 className="text-lg sm:text-xl font-semibold text-white mb-3 flex items-center gap-2">
                                <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-green-700 rounded-full"></div>
                                Current Focus
                            </h3>
                            <p className="text-gray-300 text-sm sm:text-base">
                                Mastering machine learning algorithms and neural networks to build next-generation AI applications.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Custom CSS for smooth rotation */}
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