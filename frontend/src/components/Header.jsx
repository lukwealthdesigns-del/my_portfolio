import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';

function Header() { 
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [loginData, setLoginData] = useState({ username: "", password: "" });
    const [loginError, setLoginError] = useState("");
    const loginPopupRef = useRef(null);
    const navigate = useNavigate();
    
    const { isDarkMode } = useTheme();

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (loginPopupRef.current && !loginPopupRef.current.contains(event.target)) {
                setIsLoginOpen(false);
                setLoginError("");
                setLoginData({ username: "", password: "" });
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            const offset = 80;
            const elementPosition = element.offsetTop - offset;
            
            window.scrollTo({
                top: elementPosition,
                behavior: "smooth"
            });
        }
        setIsMenuOpen(false);
    };

    useEffect(() => {
        const handleScroll = () => {
            const sections = ["home", "about", "skills", "projects", "contact"];
            const scrollPosition = window.scrollY + 100;

            let currentSection = "home";
            
            sections.forEach((section) => {
                const element = document.getElementById(section);
                if (element) {
                    const elementTop = element.offsetTop;
                    const elementBottom = elementTop + element.offsetHeight;
                    
                    if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
                        currentSection = section;
                    }
                }
            });

            setActiveSection(currentSection);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLogin = (e) => {
        e.preventDefault();
        setLoginError("");

        if (loginData.username === "admin" && loginData.password === "password") {
            setIsLoginOpen(false);
            setLoginData({ username: "", password: "" });
            navigate('/dashboard');
        } else {
            setLoginError("Invalid username or password");
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setLoginData(prev => ({
            ...prev,
            [name]: value
        }));
        if (loginError) setLoginError("");
    };

    const handleCancel = () => {
        setIsLoginOpen(false);
        setLoginError("");
        setLoginData({ username: "", password: "" });
    };

    const getLinkClass = (section) => {
        const baseClasses = "font-medium transition-all duration-300 cursor-pointer relative";
        if (activeSection === section) {
            return `${baseClasses} ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} bg-clip-text text-transparent font-semibold`;
        }
        return `${baseClasses} ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} hover:${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#0a60a4] to-[#064473]'} hover:bg-clip-text hover:text-transparent`;
    };

    const getMobileLinkClass = (section) => {
        const baseClasses = "font-medium py-3 px-4 transition-all duration-300 rounded-lg";
        if (activeSection === section) {
            return `${baseClasses} border-s-10 ${isDarkMode ? 'border-blue-500' : 'border-[#064473]'} border ${isDarkMode ? 'text-white' : 'text-gray-900'} font-semibold shadow-lg`;
        }
        return `${baseClasses} ${isDarkMode ? 'text-gray-200 hover:text-white' : 'text-gray-700 hover:text-gray-900'} hover:bg-gradient-to-r hover:from-${isDarkMode ? 'blue-400/10' : '[#0a60a4]/10'} hover:to-${isDarkMode ? 'blue-600/10' : '[#064473]/10'}`;
    };

    return(
        <header className={`sticky top-0 z-50 ${isDarkMode ? 'bg-black/95' : 'bg-white/95'} backdrop-blur-lg shadow-2xl px-4 lg:px-0 py-4 border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-300'}`}>
            <nav className="px-5 py-4 rounded-2xl flex items-center justify-between relative lg:px-9">
                <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-2xl opacity-20 blur-sm`}></div>
                <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-2xl opacity-10`}></div>
                <div className={`absolute inset-[1px] ${isDarkMode ? 'bg-black' : 'bg-white'} rounded-2xl`}></div>
                
                <div className="relative z-10 flex items-center gap-3 cursor-pointer group"
                    onClick={() => setIsLoginOpen(true)}
                >
                    <div className={`w-12 h-12 rounded-full ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} flex items-center justify-center font-semibold text-white shadow-lg group-hover:shadow-${isDarkMode ? 'blue-400/25' : '[#0a60a4]/25'} transition-all duration-300 group-hover:scale-105`}>
                        <span className="text-lg">L</span>
                    </div>
                    <div className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-bold text-xl ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} bg-clip-text text-transparent`}>
                        Lukman
                    </div>
                </div>
                
                <ul className={`hidden lg:flex gap-6 relative z-10 ${isDarkMode ? 'text-gray-200' : 'text-gray-600'}`}>
                    {["home", "about", "skills", "projects", "contact"].map((section) => (
                        <li key={section}>
                            <button
                                onClick={() => scrollToSection(section)}
                                className={getLinkClass(section)}
                            >
                                {section.charAt(0).toUpperCase() + section.slice(1)}
                            </button>
                        </li>
                    ))}
                </ul>

                <div className="hidden lg:flex items-center gap-4 relative z-10">
                    <div className="flex items-center justify-center mr-2">
                        <ThemeToggle />
                    </div>
                    
                    <button 
                        className="relative text-white cursor-pointer py-3 px-8 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
                        onClick={() => scrollToSection("contact")}
                    >
                        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-xl`}></div>
                        <div className={`absolute inset-3 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} round-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md group-hover:scale-110`}></div>
                        <span className="relative z-10">Contact me</span>
                    </button>
                </div>

                <div className="lg:hidden flex items-center gap-3">
                    <div className="relative z-20">
                        <ThemeToggle />
                    </div>
                    
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="relative z-10 text-gray-600 dark:text-gray-200 cursor-pointer w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-300 hover:scale-105 group"
                    >
                        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400/20 to-blue-600/20' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-xl border ${isDarkMode ? 'border-blue-400/30' : 'border-[#0a60a4]/30'}`}></div>
                        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-sm`}></div>
                        
                        <span className="text-xl font-bold relative z-10">
                            {isMenuOpen ? '✕' : '☰'}
                        </span>
                    </button>
                </div>
            </nav>
            
            {isMenuOpen && (
                <div className="lg:hidden relative mt-4 rounded-2xl overflow-hidden animate-fadeIn">
                    <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-br from-blue-400/10 to-blue-600/5' : 'bg-gradient-to-br from-[#064473]/10 to-[#0a60a4]/5'} backdrop-blur-lg`}></div>
                    <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400/5 to-blue-600/5' : 'bg-gradient-to-r from-[#064473]/5 to-[#0a60a4]/5'} border ${isDarkMode ? 'border-blue-400/20' : 'border-[#0a60a4]/20'} rounded-2xl`}></div>
                    
                    <div className="relative z-10 py-6 px-4">
                        <div className="flex items-center justify-center mb-4">
                            <div className="flex items-center gap-2">
                                <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                    {isDarkMode ? 'Dark Mode' : 'Light Mode'}
                                </span>
                                <ThemeToggle />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            {["home", "about", "skills", "projects", "contact"].map((section) => (
                                <button 
                                    key={section}
                                    onClick={() => scrollToSection(section)}
                                    className={getMobileLinkClass(section)}
                                >
                                    {section.charAt(0).toUpperCase() + section.slice(1)}
                                </button>
                            ))}
                            
                            <button 
                                className="relative mt-4 text-white px-6 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 group"
                                onClick={() => scrollToSection("contact")}
                            >
                                <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-xl`}></div>
                                <div className={`absolute inset-1 ${isDarkMode ? 'bg-gradient-to-r from-blue-500 to-blue-700' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md group-hover:scale-110`}></div>
                                <span className="relative z-10">Contact me</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {isLoginOpen && (
                <div className="fixed mt-50 inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div 
                        ref={loginPopupRef}
                        className={`relative ${isDarkMode ? 'bg-gray-900' : 'bg-white'} border ${isDarkMode ? 'border-blue-400/30' : 'border-[#0a60a4]/30'} rounded-2xl w-full max-w-md mx-auto`}
                    >
                        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400/20 to-blue-600/20' : 'bg-gradient-to-r from-[#064473]/20 to-[#0a60a4]/20'} rounded-2xl opacity-20 blur-sm`}></div>
                        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400/10 to-blue-600/10' : 'bg-gradient-to-r from-[#064473]/10 to-[#0a60a4]/10'} rounded-2xl opacity-10`}></div>
                        <div className={`absolute inset-[1px] ${isDarkMode ? 'bg-gray-900' : 'bg-white'} rounded-2xl`}></div>
                        
                        <div className="relative z-10 p-8">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center bg-gradient-to-r from-[#0a60a4] to-[#064473] bg-clip-text text-transparent">
                                Login to Dashboard
                            </h2>
                            
                            <form onSubmit={handleLogin} className="space-y-4">
                                <div>
                                    <label className={`block ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} text-sm font-medium mb-2`}>
                                        Username
                                    </label>
                                    <input
                                        type="text"
                                        name="username"
                                        value={loginData.username}
                                        onChange={handleInputChange}
                                        className={`w-full px-4 py-3 ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'} border ${isDarkMode ? 'border-gray-700' : 'border-gray-300'} rounded-xl ${isDarkMode ? 'text-white' : 'text-gray-900'} ${isDarkMode ? 'placeholder-gray-400' : 'placeholder-gray-500'} focus:outline-none focus:border-${isDarkMode ? 'blue-400' : '[#0a60a4]'} focus:ring-1 focus:ring-${isDarkMode ? 'blue-400' : '[#0a60a4]'} transition-all duration-300`}
                                        placeholder="Enter username"
                                        required
                                    />
                                </div>
                                
                                <div>
                                    <label className={`block ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} text-sm font-medium mb-2`}>
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={loginData.password}
                                        onChange={handleInputChange}
                                        className={`w-full px-4 py-3 ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'} border ${isDarkMode ? 'border-gray-700' : 'border-gray-300'} rounded-xl ${isDarkMode ? 'text-white' : 'text-gray-900'} ${isDarkMode ? 'placeholder-gray-400' : 'placeholder-gray-500'} focus:outline-none focus:border-${isDarkMode ? 'blue-400' : '[#0a60a4]'} focus:ring-1 focus:ring-${isDarkMode ? 'blue-400' : '[#0a60a4]'} transition-all duration-300`}
                                        placeholder="Enter password"
                                        required
                                    />
                                </div>

                                {loginError && (
                                    <div className="text-red-400 text-sm text-center bg-red-400/10 py-2 px-4 rounded-xl border border-red-400/30">
                                        {loginError}
                                    </div>
                                )}

                                <div className="flex gap-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={handleCancel}
                                        className={`flex-1 relative ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} cursor-pointer py-3 px-8 rounded-xl font-semibold transition-all duration-300 hover:scale-105 group border ${isDarkMode ? 'border-gray-600' : 'border-gray-400'} ${isDarkMode ? 'hover:border-gray-400' : 'hover:border-gray-600'}`}
                                    >
                                        <span className="relative z-10">Cancel</span>
                                    </button>
                                    
                                    <button
                                        type="submit"
                                        className="flex-1 relative text-white cursor-pointer py-3 px-8 rounded-xl font-semibold transition-all duration-300 hover:scale-105 group"
                                    >
                                        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-xl`}></div>
                                        <div className={`absolute inset-3 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md group-hover:scale-110`}></div>
                                        <span className="relative z-10">Login</span>
                                    </button>
                                </div>
                            </form>

                            <div className={`mt-6 text-center text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                <p>Demo credentials:</p>
                                <p>Username: <span className={`${isDarkMode ? 'text-blue-400' : 'text-[#0a60a4]'}`}>admin</span></p>
                                <p>Password: <span className={`${isDarkMode ? 'text-blue-400' : 'text-[#0a60a4]'}`}>password</span></p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}

export default Header;