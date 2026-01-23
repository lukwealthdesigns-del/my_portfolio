import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { FaGithub, FaBehance, FaLinkedin, FaEnvelope, FaDownload, FaArrowRight } from 'react-icons/fa';

function Hero() {
    const { isDarkMode } = useTheme();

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

    const downloadCV = () => {
        const cvUrl = 'https://drive.google.com/file/d/10QGmBpGd7ekUzKagOu_yeAB9Fox9RAb9/view?usp=sharing';
        window.open(cvUrl, '_blank');
    };

    return(
        <section className={`p-4 sm:p-6 lg:p-8 xl:p-10 mt-8 sm:mt-10 ${isDarkMode ? 'bg-gradient-to-br from-black via-gray-900 to-black' : 'bg-gradient-to-br from-white via-blue-50 to-white'}`}>
            <div className='grid grid-cols-1 gap-8 sm:gap-10 lg:gap-12 xl:grid-cols-2 max-w-7xl mx-auto'>
                <div className='flex flex-col gap-6 sm:gap-8 lg:gap-9 justify-center order-2 xl:order-1'>
                    <h1 className={`text-center font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl xl:text-left leading-tight ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                        Hi, I'm an{' '}
                        <span className={`${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} bg-clip-text text-transparent`}>
                            AI Developer
                        </span>
                    </h1>
                    <p className={`text-center text-sm sm:text-base lg:text-lg xl:text-left max-w-2xl xl:max-w-none mx-auto xl:mx-0 px-4 sm:px-0 leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        Passionate about creating intelligent solutions that leverage artificial intelligence 
                        to solve real-world problems.I'm constantly learning, experimenting, and improving my craft to stay ahead in the evolving world of AI.
                    </p>
                    
                    <div className='flex flex-col items-center xl:items-start gap-4 sm:gap-5 lg:gap-6'>
                        <div className='flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-5 items-center justify-center xl:justify-start w-full sm:w-auto'>
                            <button 
                                onClick={scrollToProjects}
                                className={`relative px-8 py-4 rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl group font-semibold text-base sm:text-lg w-full sm:w-auto text-center ${isDarkMode ? 'text-white' : 'text-gray-800'}`}
                            >
                                <div className={`absolute inset-0 rounded-xl opacity-80 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'}`}></div>
                                <div className={`absolute inset-[1px] rounded-xl group-hover:bg-transparent transition-all duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`}></div>
                                
                                <span className={`relative z-10 flex items-center justify-center gap-2 ${isDarkMode ? '' : 'group-hover:text-white'}`}>
                                    View my works
                                    <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
                                </span>
                            </button>

                            <button 
                                onClick={downloadCV}
                                className='relative text-white px-8 py-4 rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl group font-semibold text-base sm:text-lg w-full sm:w-auto text-center'
                            >
                                <div className={`absolute inset-0 rounded-xl ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'}`}></div>
                                
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    Download CV
                                    <FaDownload className="group-hover:scale-110 transition-transform duration-300" />
                                </span>
                            </button>
                        </div>
                        
                        <div className='flex gap-4 sm:gap-5 lg:gap-6 items-center justify-center xl:justify-start'>
                            <a 
                                className='relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all duration-300 ease-in-out hover:scale-110 group'
                                href="https://github.com/lukwealthdesigns-del" 
                                target='_blank'
                                rel='noopener noreferrer'
                                aria-label="GitHub"
                            >
                                <div className={`absolute inset-0 rounded-full opacity-80 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'}`}></div>
                                <div className={`absolute inset-[1px] rounded-full group-hover:bg-transparent transition-all duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`}></div>
                                <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'}`}></div>
                                
                                <FaGithub className={`text-lg sm:text-xl group-hover:text-white relative z-10 transition-colors duration-300 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`} />
                            </a>
                            
                            <a 
                                className='relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all duration-300 ease-in-out hover:scale-110 group'
                                href="https://www.linkedin.com/in/lukman-ibrahim-21ba67276"
                                target='_blank'
                                rel='noopener noreferrer' 
                                aria-label="LinkedIn"
                            >
                                <div className={`absolute inset-0 rounded-full opacity-80 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'}`}></div>
                                <div className={`absolute inset-[1px] rounded-full group-hover:bg-transparent transition-all duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`}></div>
                                <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'}`}></div>
                                
                                <FaLinkedin className={`text-lg sm:text-xl group-hover:text-white relative z-10 transition-colors duration-300 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`} />
                            </a>
                            
                            <a 
                                className='relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all duration-300 ease-in-out hover:scale-110 group'
                                href="mailto:lukwealthdesigns@gmail.com" 
                                target='_blank'
                                rel='noopener noreferrer'
                                aria-label="Email"
                            >
                                <div className={`absolute inset-0 rounded-full opacity-80 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'}`}></div>
                                <div className={`absolute inset-[1px] rounded-full group-hover:bg-transparent transition-all duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`}></div>
                                <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'}`}></div>
                                
                                <FaEnvelope className={`text-lg sm:text-xl group-hover:text-white relative z-10 transition-colors duration-300 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`} />
                            </a>
                            
                            <a 
                                className='relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all duration-300 ease-in-out hover:scale-110 group'
                                href="https://www.behance.net/lukmanibrahim9" 
                                target='_blank'
                                rel='noopener noreferrer'
                                aria-label="Behance"
                            >
                                <div className={`absolute inset-0 rounded-full opacity-80 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'}`}></div>
                                <div className={`absolute inset-[1px] rounded-full group-hover:bg-transparent transition-all duration-300 ${isDarkMode ? 'bg-black' : 'bg-white'}`}></div>
                                <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'}`}></div>
                                
                                <FaBehance className={`text-lg sm:text-xl group-hover:text-white relative z-10 transition-colors duration-300 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className='flex items-center justify-center xl:justify-end order-1 xl:order-2'>
                    <div className='relative group'>
                        <div className={`absolute inset-0 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300 animate-pulse ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'}`}></div>
                        
                        <div className={`relative w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-105 ${isDarkMode ? 'bg-gradient-to-br from-blue-400 to-blue-600 group-hover:shadow-blue-400/25' : 'bg-gradient-to-br from-[#064473] to-[#0a60a4] group-hover:shadow-[#0a60a4]/25'}`}>
                            <div className='w-[96%] h-[96%] rounded-full flex items-center justify-center overflow-hidden border-1 border-transparent bg-clip-padding'>
                                <div className={`w-full h-full bg-gradient-to-br ${isDarkMode ? 'from-gray-800 to-gray-900' : 'from-gray-100 to-gray-200'} flex items-center justify-center`}>
                                    <img className='mt-26 ml-5 sm:mr-8 lg:mt-40 mr-7' src="https://github.com/user-attachments/assets/d358a0fe-0b40-4bb2-9054-bbb2ea5b89ce" alt="" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero;