import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

// Define and export the projects array
export const allProjects = [
    {
        title: "KudiPAL",
        description: "An AI-Powered Financial Padi for smart money management",
        technologies: ["React", "Python", "JavaScript", "AI Stacks"],
        images: [
            "https://github.com/user-attachments/assets/e051471e-649e-4001-b5c5-b6de51000fb9",
            "https://github.com/user-attachments/assets/2ed2c16d-2141-443b-9e95-37d7b3859695",
            "https://github.com/user-attachments/assets/ecac5345-6ac4-46f3-8848-3cb8bb18b91a",
            "https://github.com/user-attachments/assets/babe6f69-18a1-4757-bade-c4f48836f24e",
            "https://github.com/user-attachments/assets/d8520664-3b2d-4932-8f5b-d38ef04bd370"
        ],
        github: "#",
        demo: "#",
        status: "In Progress",
        category: "AI Development"
    },
    {
        title: "NelFI",
        description: "An Intelligent Student Loan Navigator Embedded in the Official NELFUND Homepage",
        technologies: ["React", "Python", "JavaScript", "Langchain", "Langgraph"],
        images: [
            "https://github.com/user-attachments/assets/9b46372a-ff12-46d3-9eef-eda86dd29882",
            "https://github.com/user-attachments/assets/8d5efc2e-c35f-4a54-a677-cafa40d1ac05",
            "https://github.com/user-attachments/assets/b46579ac-cd96-4c27-928c-473c91a206df"
        ],
        github: "#",
        demo: "#",
        status: "Planned",
        category: "AI Development"
    },
    {
        title: "Wayva AI Travel Planner",
        description: "Get real-time adjustments, smart updates, and seamless trip planning — all in one elegant app.",
        technologies: ["Figma"],
        images: [
            "https://github.com/user-attachments/assets/32fb99bd-bedb-4a2d-a3c0-7a446e121a5d",
            "https://github.com/user-attachments/assets/7a6daf99-21c0-4d84-9327-27c45b2f03c3",
            "https://github.com/user-attachments/assets/1f08a32e-9faa-4bf0-b58f-0637fc3d6f8d",
            "https://github.com/user-attachments/assets/a3a95b32-6eac-4008-963a-9f0c23241f44",
            "https://github.com/user-attachments/assets/35073658-5a03-4653-8f14-671a28fc2b0f",
            "https://github.com/user-attachments/assets/dd80bcd9-f42d-49bd-a241-7702a66f17f1",
            "https://github.com/user-attachments/assets/6cb146ec-1d61-4cee-88d2-3f2b3846ef39",
            "https://github.com/user-attachments/assets/e2a26d47-b328-4368-9077-49d82f392b04"
        ],
        
        demo: "#",
        status: "Coming Soon",
        category: "UI/UX Design"
    },
    {
        title: "Calculator",
        description: "Calculator with amazing desing design and calculating in real time",
        technologies: ["HTML", "CSS", "JavaScript"],
        images: [
            "https://github.com/user-attachments/assets/1f736d95-0550-4941-843d-61f78112f9a9",
            "https://github.com/user-attachments/assets/1f736d95-0550-4941-843d-61f78112f9a9"
            
        ],
        github: "#",
        demo: "#",
        status: "Completed",
        category: "Frontend Development"
    },
    {
        title: "Foodie Restaurant Website Design",
        description: "Foodie is a resturant brand with a new design image for their website. We collaborated by studying the design and layout to recreate it using html and css.This project was carried out by the whole team, each contibuting thier level of creativity to ensure this design is a close replica.",
        technologies: ["HTML", "CSS", "JavaScript"],
        images: [
            "https://github.com/user-attachments/assets/455bba2e-60e6-48fb-8cee-8b1f3c5a70a9",
            "https://github.com/user-attachments/assets/c154ebe7-fcc3-420a-b104-8f9e978d37cf",
            "https://github.com/user-attachments/assets/247ef010-23a1-4747-b287-3c5b0ca56736",
            "https://github.com/user-attachments/assets/c89143f2-e07c-4e75-81c0-a65838bcff48",
            "https://github.com/user-attachments/assets/4c9cf4f1-7732-45f0-89e4-3e92bdc4649b",
            "https://github.com/user-attachments/assets/0cb8f07a-36c1-4830-8e17-a514701112e5"
        ],
        github: "#",
        demo: "#",
        status: "In Progress",
        category: "Completed"
    },
    {
        title: "Drug Abuse",
        description: "This is a simple but powerful website that launch a say no to drug awareness campaign to educate young poeple and inspire them to make btter life choices.",
        technologies: ["HTML", "CSS", "JavaScript"],
        images: [
            "https://github.com/user-attachments/assets/f45ccf52-048a-4992-b327-d66b8b66fc6b",
            "https://github.com/user-attachments/assets/b3cb7795-bb88-4f84-932a-22e7b05ec634",
            "https://github.com/user-attachments/assets/535eb3a0-99ac-445c-86e2-d59b12034363"
        ],
        github: "#",
        demo: "#",
        status: "Planned",
        category: "Frontend Development"
    },
    {
        title: "Pharma Verify",
        description: "Verification of Drug Authenticity using AI",
        technologies: ["React", "Tailwind CSS", "JavaScript", "Langraph"],
        images: [
            "https://github.com/user-attachments/assets/5b70ace1-51e1-40ef-940e-9f5734f47c34",
            "https://github.com/user-attachments/assets/6737a488-1f13-44fe-9536-e443c1c87c46",
            "https://github.com/user-attachments/assets/e6a494a9-2dc0-409d-8783-6853f39080f0",
            "https://github.com/user-attachments/assets/6a78c094-84e0-4f19-a2ca-c5af9a56c704",
            "https://github.com/user-attachments/assets/478d9344-6a33-4712-91c5-883f397ab332"
        ],
        github: "#",
        demo: "#",
        status: "In Progress",
        category: "AI Development"
    },
    {
        title: "Library Management System",
        description: "An AI-powered chat assistant using natural language processing to manage library",
        technologies: ["HTML", "CSS", "JavaScript"],
        images: [
            "https://github.com/user-attachments/assets/2f7a5bf3-b8ec-4739-86b4-885355ac80e6",
            "https://github.com/user-attachments/assets/3dc324b9-794f-4da3-961d-229f76929019",
            "https://github.com/user-attachments/assets/23c02b14-1f43-4329-925f-0f3444b513ed"
        ],
        github: "#",
        demo: "#",
        status: "In Progress",
        category: "Web Development"
    },
    {
        title: "Freshbite Cafe",
        description: "FreshBite Cafe Digital Menu System is a simple, browser-based digital menu system that allows staff to manage menu items and customers to browse and order food.",
        technologies: ["HTML", "CSS", "JavaScript"],
        images: [
            "https://github.com/user-attachments/assets/895d1c9e-338e-4af1-b84c-3c67ecd61f83",
            "https://github.com/user-attachments/assets/ee218e14-1fbb-4d6a-93bd-680821427d0f",
            "https://github.com/user-attachments/assets/1fa688fa-a0fa-4e0a-9b85-d88edd3337b7"
        ],
        github: "#",
        demo: "#",
        status: "Planned",
        category: "Frontend Development"
    },
    {
        title: "Nigerian States Card",
        description: "Showing all the Nigerian States we have and their vital info in a card",
        technologies: ["React", "JavaScript"],
        images: [
            "https://github.com/user-attachments/assets/89ced6d5-267e-4e17-aa4a-ea568230c5f9",
            "https://github.com/user-attachments/assets/b7ee3808-246e-49f7-ba75-4c687175a855",
            "https://github.com/user-attachments/assets/27c2bfa3-4305-4a18-9112-7230b7250ffe",
            "https://github.com/user-attachments/assets/5b63b1f6-59a2-4ecb-9159-c9daf81d4638"
        ],
        github: "#",
        demo: "#",
        status: "Completed",
        category: "Frontend|Backend Development"
    }
];

function Projects() {
    const { isDarkMode } = useTheme();
    const navigate = useNavigate();
    const [currentImageIndexes, setCurrentImageIndexes] = useState({});
    
    // Initialize image indexes for each project
    useEffect(() => {
        const initialIndexes = {};
        allProjects.forEach((_, index) => {
            initialIndexes[index] = 0;
        });
        setCurrentImageIndexes(initialIndexes);
    }, []);

    // Auto-slide images for each project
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
        }, 4000); // Change image every 4 seconds

        return () => clearInterval(interval);
    }, []);

    // Manual image navigation
    const goToImage = (projectIndex, imageIndex) => {
        setCurrentImageIndexes(prev => ({
            ...prev,
            [projectIndex]: imageIndex
        }));
    };

    // Show only first 3 projects on main page
    const displayedProjects = allProjects.slice(0, 3);

    const scrollToContact = () => {
        const element = document.getElementById('contact');
        if (element) {
            const offset = 80;
            const elementPosition = element.offsetTop - offset;
            window.scrollTo({
                top: elementPosition,
                behavior: "smooth"
            });
        }
    };

    const navigateToProjectsPage = () => {
        navigate('/projects');
    };

    return (
        <section className={`p-4 sm:p-6 lg:p-8 xl:p-10 ${isDarkMode ? 'bg-gradient-to-br from-black via-gray-900 to-black' : 'bg-gradient-to-br from-white via-blue-50 to-white'}`} id="projects">
            <div className={`max-w-7xl mx-auto ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                <h2 className='font-bold text-2xl sm:text-3xl lg:text-4xl text-center mb-4 sm:mb-5'>
                    <span className={`${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} bg-clip-text text-transparent`}>PROJECTS</span>
                </h2>
                <p className={`text-center mb-8 sm:mb-12 lg:mb-16 max-w-2xl mx-auto px-4 sm:px-0 text-sm sm:text-base lg:text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Showcasing my journey into design, web development and artificial intelligence.
                </p>
                
                <div className='grid grid-cols-1 gap-6 sm:gap-8 lg:gap-10 md:grid-cols-2 lg:grid-cols-3'>
                    {displayedProjects.map((project, index) => (
                        <div 
                            key={index} 
                            className='relative group p-6 sm:p-8 rounded-3xl transition-all duration-500 hover:scale-105 hover:shadow-2xl overflow-hidden'
                        >
                            <div className={`absolute inset-[1px] ${isDarkMode ? 'bg-gray-900' : 'bg-white'} rounded-3xl ${isDarkMode ? 'group-hover:bg-gray-800/50' : 'group-hover:bg-gray-100/50'} transition-all duration-300`}></div>
                            
                            <div className='relative z-10'>
                                {/* Project Header with Image Slider */}
                                <div className='relative rounded-2xl mb-6 overflow-hidden h-48 sm:h-56 group/image'>
                                    {/* Image Slider */}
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
                                    
                                    {/* Image Navigation Dots */}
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
                                                            ? `${isDarkMode ? 'bg-white' : 'bg-gray-800'} scale-125`
                                                            : `${isDarkMode ? 'bg-white/50' : 'bg-gray-800/50'} hover:${isDarkMode ? 'bg-white/70' : 'bg-gray-800/70'}`
                                                    }`}
                                                />
                                            ))}
                                        </div>
                                    )}
                                    
                                    {/* Status Badge */}
                                    <div className={`absolute top-3 right-3 ${isDarkMode ? 'bg-black/80' : 'bg-white/80'} backdrop-blur-sm px-3 py-2 rounded-lg border ${isDarkMode ? 'border-white/20' : 'border-gray-300/20'}`}>
                                        <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{project.status}</span>
                                    </div>
                                    
                                    {/* Image Overlay Gradient */}
                                    <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-t from-black/60' : 'bg-gradient-to-t from-white/60'} via-transparent to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-300`}></div>
                                </div>
                                
                                {/* Project Content */}
                                <div className="mt-5">
                                    <h3 className={`text-lg sm:text-xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'} group-hover:text-transparent ${isDarkMode ? 'group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-blue-600' : 'group-hover:bg-gradient-to-r group-hover:from-[#064473] group-hover:to-[#0a60a4]'} group-hover:bg-clip-text transition-all duration-300`}>
                                        {project.title}
                                    </h3>
                                    <p className={`text-sm sm:text-base ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} mb-4 leading-relaxed`}>
                                        {project.description}
                                    </p>
                                    
                                    {/* Technologies */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.technologies.map((tech, techIndex) => (
                                            <span 
                                                key={techIndex} 
                                                className="relative px-3 py-1 rounded-lg text-xs sm:text-sm text-center whitespace-nowrap transition-all duration-300 group-hover/tech:scale-105 overflow-hidden"
                                            >
                                                <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} opacity-20 group-hover/tech:opacity-30 transition-opacity duration-300`}></div>
                                                <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} opacity-0 group-hover/tech:opacity-10 transition-opacity duration-300`}></div>
                                                <span className={`relative z-10 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} group-hover/tech:${isDarkMode ? 'text-white' : 'text-gray-900'} transition-colors duration-300`}>
                                                    {tech}
                                                </span>
                                            </span>
                                        ))}
                                    </div>
                                    
                                    {/* Category */}
                                    <div className="mb-6 sm:mb-8 mt-6">
                                        <span className={`py-3 text-base sm:text-lg font-bold text-transparent ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} bg-clip-text`}>
                                            {project.category}
                                        </span>
                                    </div>
                                </div>
                                
                                {/* Project Links */}
                                <div className="flex gap-4 sm:gap-6 justify-center sm:justify-start">
                                    <a 
                                        href={project.github} 
                                        className="relative flex items-center gap-2 sm:gap-3 font-semibold transition-all duration-300 group/link hover:scale-105"
                                    >
                                        <div className={`absolute -inset-2 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-lg opacity-0 group-hover/link:opacity-20 transition-opacity duration-300`}></div>
                                        <FaGithub className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} group-hover/link:text-transparent ${isDarkMode ? 'group-hover/link:bg-gradient-to-r group-hover/link:from-blue-400 group-hover/link:to-blue-600' : 'group-hover/link:bg-gradient-to-r group-hover/link:from-[#064473] group-hover/link:to-[#0a60a4]'} group-hover/link:bg-clip-text transition-all duration-300`} /> 
                                        <span className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'} group-hover/link:text-transparent ${isDarkMode ? 'group-hover/link:bg-gradient-to-r group-hover/link:from-blue-400 group-hover/link:to-blue-600' : 'group-hover/link:bg-gradient-to-r group-hover/link:from-[#064473] group-hover/link:to-[#0a60a4]'} group-hover/link:bg-clip-text transition-all duration-300`}>
                                            Code
                                        </span>
                                    </a>
                                    <a 
                                        href={project.demo} 
                                        className="relative flex items-center gap-2 sm:gap-3 font-semibold transition-all duration-300 group/link hover:scale-105"
                                    >
                                        <div className={`absolute -inset-2 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-lg opacity-0 group-hover/link:opacity-20 transition-opacity duration-300`}></div>
                                        <FaExternalLinkAlt className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} group-hover/link:text-transparent ${isDarkMode ? 'group-hover/link:bg-gradient-to-r group-hover/link:from-blue-400 group-hover/link:to-blue-600' : 'group-hover/link:bg-gradient-to-r group-hover/link:from-[#064473] group-hover/link:to-[#0a60a4]'} group-hover/link:bg-clip-text transition-all duration-300`} /> 
                                        <span className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'} group-hover/link:text-transparent ${isDarkMode ? 'group-hover/link:bg-gradient-to-r group-hover/link:from-blue-400 group-hover/link:to-blue-600' : 'group-hover/link:bg-gradient-to-r group-hover/link:from-[#064473] group-hover/link:to-[#0a60a4]'} group-hover/link:bg-clip-text transition-all duration-300`}>
                                            Demo
                                        </span>
                                    </a>
                                </div>
                            </div>

                            {/* Hover Reflection Effect */}
                            <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-300 blur-xl`}></div>
                        </div>
                    ))}
                </div>
                
                {/* See More Projects Button */}
                <div className="text-center mt-12 sm:mt-16">
                    <button 
                        onClick={navigateToProjectsPage}
                        className="relative group/btn text-white px-8 py-4 rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl font-semibold text-base sm:text-lg"
                    >
                        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-xl opacity-20 blur-sm`}></div>
                        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-xl opacity-10`}></div>
                        <div className={`absolute inset-[1px] ${isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-xl ${isDarkMode ? 'group-hover/btn:bg-gray-800/50' : 'group-hover/btn:bg-gray-100/50'} transition-all duration-300`}></div>
                        
                        <span className="relative z-10 flex items-center gap-3">
                            See All Projects ({allProjects.length})
                            <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                        </span>
                    </button>
                </div>

                {/* Call to Action */}
                <div className="relative text-center mt-12 sm:mt-16 py-8 sm:py-10 rounded-3xl overflow-hidden group">
                    <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-3xl opacity-20 blur-sm`}></div>
                    <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-3xl opacity-10`}></div>
                    <div className={`absolute inset-[1px] ${isDarkMode ? 'bg-gray-900' : 'bg-white'} rounded-3xl`}></div>
                    
                    <div className="relative z-10">
                        <p className={`mb-6 text-lg sm:text-xl ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Working on exciting AI projects that will be showcased here soon!
                        </p>
                        <button 
                            onClick={scrollToContact}
                            className="relative text-white px-8 py-4 rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl group/btn font-semibold text-base sm:text-lg"
                        >
                            <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-xl`}></div>
                            <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-xl opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 blur-md group-hover/btn:scale-110`}></div>
                            
                            <span className="relative z-10 animate-pulse">
                                Collaborate With Me
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Projects;