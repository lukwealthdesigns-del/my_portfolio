import React from 'react';
import { FaPython, FaReact, FaJs, FaNodeJs, FaFigma, FaHtml5 } from 'react-icons/fa';
import { SiTensorflow, SiPytorch, SiMongodb, SiPostgresql } from 'react-icons/si';
import { SiCoreldraw, SiFastapi, SiLangchain } from 'react-icons/si'
import { FaProjectDiagram, FaCloud } from 'react-icons/fa';

function Skills() {
    const skillCategories = [
        {
            title: "AI Development",
            skills: [
                { name: "Python", level: 95, icon: <FaPython /> },
                { name: "TensorFlow", level: 20, icon: <SiTensorflow /> },
                { name: "PyTorch", level: 20, icon: <SiPytorch /> },
                { name: "Langraph", level: 20, icon: <FaProjectDiagram /> },
                { name: "LangChain", level: 20, icon: <SiLangchain /> }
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
        <section className="p-4 sm:p-6 lg:p-8 xl:p-10 bg-gradient-to-br from-black via-gray-900 to-black" id="skills">
            <div className='text-white max-w-7xl mx-auto'>
                <h2 className='font-bold text-2xl sm:text-3xl lg:text-4xl text-center mb-4 sm:mb-5'>
                    Skills & <span className="bg-gradient-to-r from-green-400 to-green-700 bg-clip-text text-transparent">Technologies</span>
                </h2>
                <p className='text-center mb-6 sm:mb-8 lg:mb-10 max-w-xl sm:max-w-2xl mx-auto px-4 sm:px-0 text-sm sm:text-base lg:text-lg text-gray-300'>
                    The tools and technologies I use to bring ideas to life
                </p>
                
                <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 lg:gap-10'>
                    {skillCategories.map((category, index) => (
                        <div 
                            className='relative group p-6 sm:p-8 lg:p-10 rounded-3xl transition-all duration-500 hover:scale-105 hover:shadow-2xl' 
                            key={index}
                        >
                            {/* Gradient Border Effect */}
                            {/* <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-3xl opacity-20 blur-sm group-hover:opacity-30 transition-opacity duration-300"></div> */}
                            {/* <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-3xl opacity-10 group-hover:opacity-15 transition-opacity duration-300"></div> */}
                            <div className="absolute inset-[1px] bg-gray-900 rounded-3xl group-hover:bg-gray-800/50 transition-all duration-300"></div>
                            
                            <div className='relative z-10'>
                                <h3 className='text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-center text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-green-400 group-hover:to-green-700 group-hover:bg-clip-text transition-all duration-300'>
                                    {category.title}
                                </h3>
                                <div className='flex flex-col gap-6 sm:gap-8 lg:gap-10'>
                                    {category.skills.map((skill, skillIndex) =>(
                                        <div className='flex flex-col gap-4 sm:gap-5 group/skill' key={skillIndex}>
                                            <div className='flex justify-between items-center gap-3 sm:gap-4'>
                                                <div className='flex gap-3 sm:gap-4 items-center'>
                                                    <span className='text-xl sm:text-2xl lg:text-3xl text-gray-400 group-hover/skill:text-transparent group-hover/skill:bg-gradient-to-r group-hover/skill:from-green-400 group-hover/skill:to-green-700 group-hover/skill:bg-clip-text transition-all duration-300'>
                                                        {skill.icon}
                                                    </span>
                                                    <span className='text-sm sm:text-base lg:text-md text-gray-300 group-hover/skill:text-white transition-colors duration-300'>
                                                        {skill.name}
                                                    </span>
                                                </div>
                                                <span className='text-sm sm:text-base font-medium text-gray-400 group-hover/skill:text-white transition-colors duration-300'>
                                                    {skill.level}%
                                                </span>
                                            </div>
                                            <div className='relative'>
                                                {/* Progress Bar Background */}
                                                <div className='rounded-full bg-gray-800 h-3 overflow-hidden'>
                                                    {/* Animated Progress Fill with Gradient */}
                                                    <div 
                                                        className='h-3 rounded-full transition-all duration-1000 ease-out group-hover/skill:scale-105 relative overflow-hidden'
                                                        style={{ width: `${skill.level}%` }}
                                                    >
                                                        {/* Gradient Fill */}
                                                        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700"></div>
                                                        {/* Shimmer Effect */}
                                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 animate-shimmer"></div>
                                                    </div>
                                                </div>
                                                {/* Progress Bar Border */}
                                                <div className="absolute inset-0 rounded-full border border-transparent bg-gradient-to-r from-green-400/30 to-green-700/30 group-hover/skill:from-green-400/50 group-hover/skill:to-green-700/50 transition-all duration-300"></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Hover Reflection Effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-300 blur-xl"></div>
                        </div>
                    ))}
                </div>

                {/* Skills Summary */}
                <div className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
                    <div className="relative group p-6 rounded-2xl text-center transition-all duration-300 hover:scale-105">
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-2xl opacity-15 blur-sm"></div>
                        <div className="absolute inset-[1px] bg-gray-900 rounded-2xl"></div>
                        <div className="relative z-10">
                            <div className="text-2xl sm:text-3xl font-bold text-transparent bg-gradient-to-r from-green-400 to-green-700 bg-clip-text mb-2">
                                7+
                            </div>
                            <div className="text-gray-300 text-sm sm:text-base">
                                Technologies Mastered
                            </div>
                        </div>
                    </div>

                    <div className="relative group p-6 rounded-2xl text-center transition-all duration-300 hover:scale-105">
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-2xl opacity-15 blur-sm"></div>
                        <div className="absolute inset-[1px] bg-gray-900 rounded-2xl"></div>
                        <div className="relative z-10">
                            <div className="text-2xl sm:text-3xl font-bold text-transparent bg-gradient-to-r from-green-400 to-green-700 bg-clip-text mb-2">
                                3
                            </div>
                            <div className="text-gray-300 text-sm sm:text-base">
                                Development Domains
                            </div>
                        </div>
                    </div>

                    <div className="relative group p-6 rounded-2xl text-center transition-all duration-300 hover:scale-105">
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-2xl opacity-15 blur-sm"></div>
                        <div className="absolute inset-[1px] bg-gray-900 rounded-2xl"></div>
                        <div className="relative z-10">
                            <div className="text-2xl sm:text-3xl font-bold text-transparent bg-gradient-to-r from-green-400 to-green-700 bg-clip-text mb-2">
                                85%
                            </div>
                            <div className="text-gray-300 text-sm sm:text-base">
                                Average Proficiency
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add shimmer animation to CSS */}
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