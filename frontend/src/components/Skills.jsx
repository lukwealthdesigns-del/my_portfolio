import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { FaPython, FaReact, FaJs, FaNodeJs, FaFigma, FaHtml5 } from 'react-icons/fa';
import { SiTensorflow, SiPytorch, SiMongodb, SiPostgresql } from 'react-icons/si';
import { SiCoreldraw, SiFastapi, SiLangchain } from 'react-icons/si'
import { FaProjectDiagram, FaCloud } from 'react-icons/fa';

function Skills() {
    const { isDarkMode } = useTheme();

    const skillCategories = [
        {
            title: "AI Development",
            skills: [
                { name: "Python", level: 95, icon: <FaPython /> },
                { name: "TensorFlow", level: 20, icon: <SiTensorflow /> },
                { name: "PyTorch", level: 20, icon: <SiPytorch /> },
                { name: "Langraph", level: 90, icon: <FaProjectDiagram /> },
                { name: "LangChain", level: 90, icon: <SiLangchain /> }
            ]
        },
        {
            title: "Frontend Development",
            skills: [
                { name: "React", level: 95, icon: <FaReact /> },
                { name: "JavaScript", level: 90, icon: <FaJs /> },
                { name: "HTML/CSS", level: 95, icon: <FaHtml5/> },
                { name: "UI/UX Design", level: 95, icon: <FaFigma /> },
                { name: "Graphic Design", level: 95, icon: <SiCoreldraw /> }
            ]
        },
        {
            title: "Backend & Databases",
            skills: [
                { name: "Node.js", level: 80, icon: <FaNodeJs /> },
                { name: "MongoDB", level: 50, icon: <SiMongodb /> },
                { name: "MySQL", level: 90, icon: <SiPostgresql /> },
                { name: "REST APIs", level: 85, icon: <FaCloud /> },
                { name: "FastAPI", level: 85, icon: <SiFastapi /> }
            ]
        }
    ];

    return(
        <section className={`p-4 sm:p-6 lg:p-8 xl:p-10 ${isDarkMode ? 'bg-gradient-to-br from-black via-gray-900 to-black' : 'bg-gradient-to-br from-white via-blue-50 to-white'}`} id="skills">
            <div className={`max-w-7xl mx-auto ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                <h2 className='font-bold text-2xl sm:text-3xl lg:text-4xl text-center mb-4 sm:mb-5'>
                    Skills & <span className={`${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} bg-clip-text text-transparent`}>Technologies</span>
                </h2>
                <p className={`text-center mb-6 sm:mb-8 lg:mb-10 max-w-xl sm:max-w-2xl mx-auto px-4 sm:px-0 text-sm sm:text-base lg:text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    The tools and technologies I use to bring ideas to life
                </p>
                
                <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 lg:gap-10'>
                    {skillCategories.map((category, index) => (
                        <div 
                            className='relative group p-6 sm:p-8 lg:p-10 rounded-3xl transition-all duration-500 hover:scale-105 hover:shadow-2xl' 
                            key={index}
                        >
                            <div className={`absolute inset-[1px] ${isDarkMode ? 'bg-gray-900' : 'bg-white'} rounded-3xl ${isDarkMode ? 'group-hover:bg-gray-800/50' : 'group-hover:bg-gray-100/50'} transition-all duration-300`}></div>
                            
                            <div className='relative z-10'>
                                <h3 className={`text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-center ${isDarkMode ? 'text-white' : 'text-gray-800'} group-hover:text-transparent ${isDarkMode ? 'group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-blue-600' : 'group-hover:bg-gradient-to-r group-hover:from-[#064473] group-hover:to-[#0a60a4]'} group-hover:bg-clip-text transition-all duration-300`}>
                                    {category.title}
                                </h3>
                                <div className='flex flex-col gap-6 sm:gap-8 lg:gap-10'>
                                    {category.skills.map((skill, skillIndex) =>(
                                        <div className='flex flex-col gap-4 sm:gap-5 group/skill' key={skillIndex}>
                                            <div className='flex justify-between items-center gap-3 sm:gap-4'>
                                                <div className='flex gap-3 sm:gap-4 items-center'>
                                                    <span className={`text-xl sm:text-2xl lg:text-3xl ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} group-hover/skill:text-transparent ${isDarkMode ? 'group-hover/skill:bg-gradient-to-r group-hover/skill:from-blue-400 group-hover/skill:to-blue-600' : 'group-hover/skill:bg-gradient-to-r group-hover/skill:from-[#064473] group-hover/skill:to-[#0a60a4]'} group-hover/skill:bg-clip-text transition-all duration-300`}>
                                                        {skill.icon}
                                                    </span>
                                                    <span className={`text-sm sm:text-base lg:text-md ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} group-hover/skill:${isDarkMode ? 'text-white' : 'text-gray-900'} transition-colors duration-300`}>
                                                        {skill.name}
                                                    </span>
                                                </div>
                                                <span className={`text-sm sm:text-base font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} group-hover/skill:${isDarkMode ? 'text-white' : 'text-gray-900'} transition-colors duration-300`}>
                                                    {skill.level}%
                                                </span>
                                            </div>
                                            <div className='relative'>
                                                <div className={`rounded-full ${isDarkMode ? 'bg-gray-800' : 'bg-gray-200'} h-3 overflow-hidden`}>
                                                    <div 
                                                        className='h-3 rounded-full transition-all duration-1000 ease-out group-hover/skill:scale-105 relative overflow-hidden'
                                                        style={{ width: `${skill.level}%` }}
                                                    >
                                                        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'}`}></div>
                                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 animate-shimmer"></div>
                                                    </div>
                                                </div>
                                                <div className={`absolute inset-0 rounded-full border border-transparent ${isDarkMode ? 'bg-gradient-to-r from-blue-400/30 to-blue-600/30' : 'bg-gradient-to-r from-[#064473]/30 to-[#0a60a4]/30'} ${isDarkMode ? 'group-hover/skill:from-blue-400/50 group-hover/skill:to-blue-600/50' : 'group-hover/skill:from-[#064473]/50 group-hover/skill:to-[#0a60a4]/50'} transition-all duration-300`}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-300 blur-xl`}></div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
                    <div className="relative group p-6 rounded-2xl text-center transition-all duration-300 hover:scale-105">
                        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-2xl opacity-15 blur-sm`}></div>
                        <div className={`absolute inset-[1px] ${isDarkMode ? 'bg-gray-900' : 'bg-white'} rounded-2xl`}></div>
                        <div className="relative z-10">
                            <div className={`text-2xl sm:text-3xl font-bold text-transparent ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} bg-clip-text mb-2`}>
                                7+
                            </div>
                            <div className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} text-sm sm:text-base`}>
                                Technologies Mastered
                            </div>
                        </div>
                    </div>

                    <div className="relative group p-6 rounded-2xl text-center transition-all duration-300 hover:scale-105">
                        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-2xl opacity-15 blur-sm`}></div>
                        <div className={`absolute inset-[1px] ${isDarkMode ? 'bg-gray-900' : 'bg-white'} rounded-2xl`}></div>
                        <div className="relative z-10">
                            <div className={`text-2xl sm:text-3xl font-bold text-transparent ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} bg-clip-text mb-2`}>
                                3
                            </div>
                            <div className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} text-sm sm:text-base`}>
                                Development Domains
                            </div>
                        </div>
                    </div>

                    <div className="relative group p-6 rounded-2xl text-center transition-all duration-300 hover:scale-105">
                        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-2xl opacity-15 blur-sm`}></div>
                        <div className={`absolute inset-[1px] ${isDarkMode ? 'bg-gray-900' : 'bg-white'} rounded-2xl`}></div>
                        <div className="relative z-10">
                            <div className={`text-2xl sm:text-3xl font-bold text-transparent ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} bg-clip-text mb-2`}>
                                85%
                            </div>
                            <div className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} text-sm sm:text-base`}>
                                Average Proficiency
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes shimmer {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
                .animate-shimmer {
                    animation: shimmer 2s infinite;
                }
            `}</style>
        </section>
    )
}

export default Skills;