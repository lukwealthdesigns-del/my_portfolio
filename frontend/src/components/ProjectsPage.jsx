import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { allProjects } from './Projects';

function ProjectsPage() {
    const navigate = useNavigate();
    const [currentImageIndexes, setCurrentImageIndexes] = useState({});

    useEffect(() => {
        const initialIndexes = {};
        allProjects.forEach((_, index) => {
            initialIndexes[index] = 0;
        });
        setCurrentImageIndexes(initialIndexes);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndexes(prevIndexes => {
                const newIndexes = { ...prevIndexes };
                Object.keys(newIndexes).forEach(projectIndex => {
                    const currentProject = allProjects[parseInt(projectIndex)];
                    if (currentProject && currentProject.images.length > 1) {
                        newIndexes[projectIndex] = 
                            (newIndexes[projectIndex] + 1) % currentProject.images.length;
                    }
                });
                return newIndexes;
            });
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    const goToImage = (projectIndex, imageIndex) => {
        setCurrentImageIndexes(prev => ({
            ...prev,
            [projectIndex]: imageIndex
        }));
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed': return 'bg-green-500';
            case 'In Progress': return 'bg-blue-500';
            case 'Planned': return 'bg-yellow-500';
            case 'Coming Soon': return 'bg-purple-500';
            default: return 'bg-gray-500';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <button 
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors group"
                >
                    <FaArrowLeft className="group-hover:-translate-x-1 transition-transform duration-300" />
                    Back to Home
                </button>

                <div className="text-center mb-12">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                        All <span className="bg-gradient-to-r from-[#0a60a4] to-[#064473] bg-clip-text text-transparent">Projects</span>
                    </h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Explore all {allProjects.length} projects in detail with multiple views of each project
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
                    {allProjects.map((project, index) => (
                        <div 
                            key={index} 
                            className="relative group p-6 rounded-3xl transition-all duration-500 hover:scale-105 hover:shadow-2xl overflow-hidden"
                        >
                            <div className="absolute inset-[1px] bg-gray-900 rounded-3xl group-hover:bg-gray-800/50 transition-all duration-300"></div>
                            
                            <div className="relative z-10">
                                <div className='relative rounded-2xl mb-6 overflow-hidden h-48 sm:h-56 group/image'>
                                    <div className="relative w-full h-full overflow-hidden">
                                        {project.images.map((image, imgIndex) => (
                                            <div
                                                key={imgIndex}
                                                className={`absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-500 ${
                                                    imgIndex === currentImageIndexes[index] 
                                                        ? 'opacity-100' 
                                                        : 'opacity-0'
                                                }`}
                                                style={{ 
                                                    backgroundImage: `url(${image})`,
                                                    backgroundSize: 'cover',
                                                    backgroundPosition: 'center'
                                                }}
                                            />
                                        ))}
                                    </div>
                                    
                                    {project.images.length > 1 && (
                                        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-2">
                                            {project.images.map((_, dotIndex) => (
                                                <button
                                                    key={dotIndex}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        goToImage(index, dotIndex);
                                                    }}
                                                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                                        dotIndex === currentImageIndexes[index]
                                                            ? 'bg-white scale-125'
                                                            : 'bg-white/50 hover:bg-white/70'
                                                    }`}
                                                />
                                            ))}
                                        </div>
                                    )}
                                    
                                    <div className='absolute top-3 right-3 bg-black/80 backdrop-blur-sm px-3 py-2 rounded-lg border border-white/20'>
                                        <span className='text-sm font-medium text-white'>{project.status}</span>
                                    </div>
                                    
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-300"></div>
                                </div>

                                <div className="mt-5">
                                    <h3 className="text-lg sm:text-xl font-bold mb-4 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#0a60a4] group-hover:to-[#064473] group-hover:bg-clip-text transition-all duration-300">
                                        {project.title}
                                    </h3>
                                    <p className="text-sm sm:text-base text-gray-300 mb-4 leading-relaxed">
                                        {project.description}
                                    </p>
                                    
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.technologies.map((tech, techIndex) => (
                                            <span 
                                                key={techIndex} 
                                                className="relative px-3 py-1 rounded-lg text-xs sm:text-sm text-center whitespace-nowrap transition-all duration-300 group-hover/tech:scale-105 overflow-hidden"
                                            >
                                                <div className="absolute inset-0 bg-gradient-to-r from-[#0a60a4] to-[#064473] opacity-20 group-hover/tech:opacity-30 transition-opacity duration-300"></div>
                                                <div className="absolute inset-0 bg-gradient-to-r from-[#0a60a4] to-[#064473] opacity-0 group-hover/tech:opacity-10 transition-opacity duration-300"></div>
                                                <span className="relative z-10 text-gray-300 group-hover/tech:text-white transition-colors duration-300">
                                                    {tech}
                                                </span>
                                            </span>
                                        ))}
                                    </div>
                                    
                                    <div className="flex justify-between items-center mb-6">
                                        <span className='text-base font-bold text-transparent bg-gradient-to-r from-[#0a60a4] to-[#064473] bg-clip-text'>
                                            {project.category}
                                        </span>
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)} text-white`}>
                                            {project.status}
                                        </span>
                                    </div>
                                </div>
                                
                                <div className="flex gap-4 justify-center">
                                    <a 
                                        href={project.github} 
                                        className="relative flex items-center gap-2 text-gray-400 font-semibold transition-all duration-300 group/link hover:scale-105"
                                    >
                                        <div className="absolute -inset-2 bg-gradient-to-r from-[#0a60a4] to-[#064473] rounded-lg opacity-0 group-hover/link:opacity-20 transition-opacity duration-300"></div>
                                        <FaGithub className="text-lg group-hover/link:text-transparent group-hover/link:bg-gradient-to-r group-hover/link:from-[#0a60a4] group-hover/link:to-[#064473] group-hover/link:bg-clip-text transition-all duration-300" /> 
                                        <span className="group-hover/link:text-transparent group-hover/link:bg-gradient-to-r group-hover/link:from-[#0a60a4] group-hover/link:to-[#064473] group-hover/link:bg-clip-text transition-all duration-300">
                                            Code
                                        </span>
                                    </a>
                                    <a 
                                        href={project.demo} 
                                        className="relative flex items-center gap-2 text-gray-400 font-semibold transition-all duration-300 group/link hover:scale-105"
                                    >
                                        <div className="absolute -inset-2 bg-gradient-to-r from-[#0a60a4] to-[#064473] rounded-lg opacity-0 group-hover/link:opacity-20 transition-opacity duration-300"></div>
                                        <FaExternalLinkAlt className="text-lg group-hover/link:text-transparent group-hover/link:bg-gradient-to-r group-hover/link:from-[#0a60a4] group-hover/link:to-[#064473] group-hover/link:bg-clip-text transition-all duration-300" /> 
                                        <span className="group-hover/link:text-transparent group-hover/link:bg-gradient-to-r group-hover/link:from-[#0a60a4] group-hover/link:to-[#064473] group-hover/link:bg-clip-text transition-all duration-300">
                                            Demo
                                        </span>
                                    </a>
                                </div>
                            </div>

                            <div className="absolute inset-0 bg-gradient-to-r from-[#0a60a4] to-[#064473] rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-300 blur-xl"></div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <button 
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 mx-auto"
                    >
                        Back to Top
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProjectsPage;