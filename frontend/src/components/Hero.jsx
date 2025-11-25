import React from 'react';
import { FaGithub, FaBehance, FaLinkedin, FaEnvelope, FaDownload, FaArrowRight } from 'react-icons/fa';

function Hero() {
    // Function to scroll to projects section
    const scrollToProjects = () => {
        const element = document.getElementById('projects');
        if (element) {
            const offset = 80;
            const elementPosition = element.offsetTop - offset;
            window.scrollTo({
                top: elementPosition,
                behavior: "smooth"
            });
        }
    };

    // Function to download CV (replace with your actual CV URL)
    const downloadCV = () => {
        // Replace this URL with your actual CV file URL
        const cvUrl = 'https://drive.google.com/file/d/10QGmBpGd7ekUzKagOu_yeAB9Fox9RAb9/view?usp=sharing'; // or your Google Drive/Dropbox link
        window.open(cvUrl, '_blank');
    };

    return(
        <section className='border border-gradient-to-r p-4 sm:p-6 lg:p-8 xl:p-10 mt-8 sm:mt-10 bg-gradient-to-br from-black via-gray-900 to-black'>
            <div className='grid grid-cols-1 gap-8 sm:gap-10 lg:gap-12 xl:grid-cols-2 max-w-7xl mx-auto'>
                {/* Left Column - Content */}
                <div className='flex flex-col gap-6 sm:gap-8 lg:gap-9 justify-center order-2 xl:order-1'>
                    <h1 className='text-center text-white font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl xl:text-left leading-tight'>
                        Hi, I'm an{' '}
                        <span className='bg-gradient-to-r from-green-400 to-green-700 bg-clip-text text-transparent'>
                            AI Developer
                        </span>
                    </h1>
                    <p className='text-center text-gray-300 text-sm sm:text-base lg:text-lg xl:text-left max-w-2xl xl:max-w-none mx-auto xl:mx-0 px-4 sm:px-0 leading-relaxed'>
                        Passionate about creating intelligent solutions that leverage artificial intelligence 
                        to solve real-world problems.I’m constantly learning, experimenting, and improving my craft to stay ahead in the evolving world of AI.
                    </p>
                    
                    {/* Buttons and Social Links */}
                    <div className='flex flex-col items-center xl:items-start gap-4 sm:gap-5 lg:gap-6'>
                        {/* Buttons */}
                        <div className='flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-5 items-center justify-center xl:justify-start w-full sm:w-auto'>
                            {/* View My Works Button */}
                            <button 
                                onClick={scrollToProjects}
                                className='relative text-white px-8 py-4 rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl group font-semibold text-base sm:text-lg w-full sm:w-auto text-center'
                            >
                                {/* Gradient Border */}
                                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-xl opacity-80"></div>
                                <div className="absolute inset-[1px] bg-black rounded-xl group-hover:bg-transparent transition-all duration-300"></div>
                                {/* Hover Reflection */}
                                {/* <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md group-hover:scale-110"></div> */}
                                
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    View my works
                                    <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
                                </span>
                            </button>

                            {/* Download CV Button */}
                            <button 
                                onClick={downloadCV}
                                className='relative text-white px-8 py-4 rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl group font-semibold text-base sm:text-lg w-full sm:w-auto text-center'
                            >
                                {/* Gradient Background */}
                                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-xl"></div>
                                {/* Hover Reflection */}
                                {/* <div className="absolute inset-2 bg-gradient-to-r from-green-400 to-green-700 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md group-hover:scale-110"></div> */}
                                
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    Download CV
                                    <FaDownload className="group-hover:scale-110 transition-transform duration-300" />
                                </span>
                            </button>
                        </div>
                        
                        {/* Social Links */}
                        <div className='flex gap-4 sm:gap-5 lg:gap-6 items-center justify-center xl:justify-start'>
                            <a 
                                className='relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all duration-300 ease-in-out hover:scale-110 group'
                                href="https://github.com/lukwealthdesigns-del" 
                                target='_blank'
                                rel='noopener noreferrer'
                                aria-label="GitHub"
                            >
                                {/* Gradient Border */}
                                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-full opacity-80"></div>
                                <div className="absolute inset-[1px] bg-black rounded-full group-hover:bg-transparent transition-all duration-300"></div>
                                {/* Hover Reflection */}
                                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                                
                                <FaGithub className="text-lg sm:text-xl text-gray-200 group-hover:text-white relative z-10 transition-colors duration-300" />
                            </a>
                            
                            <a 
                                className='relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all duration-300 ease-in-out hover:scale-110 group'
                                href="https://www.linkedin.com/in/lukman-ibrahim-21ba67276"
                                target='_blank'
                                rel='noopener noreferrer' 
                                aria-label="LinkedIn"
                            >
                                {/* Gradient Border */}
                                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-full opacity-80"></div>
                                <div className="absolute inset-[1px] bg-black rounded-full group-hover:bg-transparent transition-all duration-300"></div>
                                {/* Hover Reflection */}
                                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                                
                                <FaLinkedin className="text-lg sm:text-xl text-gray-200 group-hover:text-white relative z-10 transition-colors duration-300" />
                            </a>
                            
                            <a 
                                className='relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all duration-300 ease-in-out hover:scale-110 group'
                                href="mailto:lukwealthdesigns@gmail.com" 
                                target='_blank'
                                rel='noopener noreferrer'
                                aria-label="Email"
                            >
                                {/* Gradient Border */}
                                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-full opacity-80"></div>
                                <div className="absolute inset-[1px] bg-black rounded-full group-hover:bg-transparent transition-all duration-300"></div>
                                {/* Hover Reflection */}
                                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                                
                                <FaEnvelope className="text-lg sm:text-xl text-gray-200 group-hover:text-white relative z-10 transition-colors duration-300" />
                            </a>
                            
                            <a 
                                className='relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all duration-300 ease-in-out hover:scale-110 group'
                                href="https://www.behance.net/lukmanibrahim9" 
                                target='_blank'
                                rel='noopener noreferrer'
                                aria-label="Behance"
                            >
                                {/* Gradient Border */}
                                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-full opacity-80"></div>
                                <div className="absolute inset-[1px] bg-black rounded-full group-hover:bg-transparent transition-all duration-300"></div>
                                {/* Hover Reflection */}
                                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                                
                                <FaBehance className="text-lg sm:text-xl text-gray-200 group-hover:text-white relative z-10 transition-colors duration-300" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Right Column - Image/Circle */}
                <div className='flex items-center justify-center xl:justify-end order-1 xl:order-2'>
                    <div className='relative group'>
                        {/* Outer Glow Effect */}
                        <div className='absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300 animate-pulse'></div>
                        
                        {/* Main Circle */}
                        <div className='relative w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-full bg-gradient-to-br from-green-400 to-green-700 flex items-center justify-center shadow-2xl group-hover:shadow-green-400/25 transition-all duration-300 group-hover:scale-105'>
                            {/* Inner Circle for Image */}
                            <div className='w-[96%] h-[96%] rounded-full bg-black flex items-center justify-center overflow-hidden border-1 border-transparent bg-clip-padding'>
                                {/* Placeholder for your image - Replace with actual image */}
                                <div className='w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center'>
                                        <img className='mt-26 ml-5 lg:mt-40 mr-9' src="https://github.com/user-attachments/assets/d358a0fe-0b40-4bb2-9054-bbb2ea5b89ce" alt="" />
    
                                </div>
                            </div>
                        </div>
                        
                        {/* Floating Elements (Optional)
                        <div className='absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-green-400 to-green-700 rounded-full opacity-70 group-hover:opacity-100 transition-opacity duration-300'></div>
                        <div className='absolute -bottom-2 -left-2 w-8 h-8 bg-gradient-to-r from-green-400 to-green-700 rounded-full opacity-50 group-hover:opacity-80 transition-opacity duration-300'></div> */}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero;