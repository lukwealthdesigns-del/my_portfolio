import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from 'react-router-dom';

function Header({ isDarkMode, setIsDarkMode }) { 
    const [isMenuOpen, setIsMenuOpen] = useState(false); //To create hambugger menu for mobile and tablet
    const [activeSection, setActiveSection] = useState("home"); //To set the active setion of the menu
    const [isLoginOpen, setIsLoginOpen] = useState(false); //To set the login for the dashboard to view all contact messages
    const [loginData, setLoginData] = useState({ username: "", password: "" }); //To confirm the login credentials
    const [loginError, setLoginError] = useState(""); //To show login error
    const loginPopupRef = useRef(null); //To show the login popup
    const navigate = useNavigate();

    //I created this to Toggle theme function
    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
    };

    //This is to close login popup when clicking outside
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

    //To ensure Smooth scroll function
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            const offset = 80; // Adjust for header height
            const elementPosition = element.offsetTop - offset;
            
            window.scrollTo({
                top: elementPosition,
                behavior: "smooth"
            });
        }
        setIsMenuOpen(false);
    };

    //To Update active section based on scroll position
    useEffect(() => {
        const handleScroll = () => {
            const sections = ["home", "about", "skills", "projects", "contact"];
            const scrollPosition = window.scrollY + 100; // Offset for header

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

        //This is to also check on initial load
        handleScroll();

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    //To Handle login form submission for the dashboard
    const handleLogin = (e) => {
        e.preventDefault();
        setLoginError("");

        // Simple validation - replace with actual authentication
        if (loginData.username === "admin" && loginData.password === "password") {
            setIsLoginOpen(false);
            setLoginData({ username: "", password: "" });
            navigate('/dashboard');
        } else {
            setLoginError("Invalid username or password");
        }
    };

    //To Handle input changes
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setLoginData(prev => ({
            ...prev,
            [name]: value
        }));
        //To Clear error when user starts typing
        if (loginError) setLoginError("");
    };

    //To handle cancel button click
    const handleCancel = () => {
        setIsLoginOpen(false);
        setLoginError("");
        setLoginData({ username: "", password: "" });
    };

    // Active link style function with gradient text
    const getLinkClass = (section) => {
        const baseClasses = "font-medium transition-all duration-300 cursor-pointer relative";
        if (activeSection === section) {
            return `${baseClasses} bg-gradient-to-r from-green-400 to-green-700 bg-clip-text text-transparent font-semibold`;
        }
        return `${baseClasses} text-gray-600 dark:text-gray-300 hover:bg-gradient-to-r hover:from-green-400 hover:to-green-700 hover:bg-clip-text hover:text-transparent`;
    };

    // Mobile link style function with gradient
    const getMobileLinkClass = (section) => {
        const baseClasses = "font-medium py-3 px-4 transition-all duration-300 rounded-lg";
        if (activeSection === section) {
            return `${baseClasses} border-s-10 border-green-600 border text-gray-900 dark:text-white font-semibold shadow-lg`;
        }
        return `${baseClasses} text-gray-700 dark:text-gray-200 hover:bg-gradient-to-r hover:from-green-400/10 hover:to-green-700/10 hover:text-gray-900 dark:hover:text-white`;
    };

    return(
        <header className="sticky top-0 z-50 bg-white/95 dark:bg-black/95 backdrop-blur-lg shadow-2xl px-4 lg:px-0 py-4 border-b border-gray-300 dark:border-gray-800">
            <nav className="px-5 py-4 rounded-2xl flex items-center justify-between relative lg:px-9">
                {/* Gradient Border Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-2xl opacity-20 blur-sm"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-2xl opacity-10"></div>
                <div className="absolute inset-[1px] bg-white dark:bg-black rounded-2xl"></div>
                
                <div className="relative z-10 flex items-center gap-3 cursor-pointer group"
                    onClick={() => setIsLoginOpen(true)}
                >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-green-400 to-green-700 flex items-center justify-center font-semibold text-white shadow-lg group-hover:shadow-green-400/25 transition-all duration-300 group-hover:scale-105">
                        <span className="text-lg">L</span>
                    </div>
                    <div className="text-gray-900 dark:text-white font-bold text-xl bg-gradient-to-r from-green-400 to-green-700 bg-clip-text text-transparent">
                        Lukman
                    </div>
                </div>
                
                {/* Desktop Navigation - Show on large screens (1024px+) */}
                <ul className="hidden lg:flex text-gray-600 dark:text-gray-200 gap-6 relative z-10">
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

                {/* Theme Toggle and Contact Button Container */}
                <div className="hidden lg:flex items-center gap-4 relative z-10">
                    {/* Theme Toggle */}
                    <div className="flex items-center">
                        <button
                            onClick={toggleTheme}
                            className="relative w-16 h-8 flex items-center bg-gray-300 dark:bg-gray-700 rounded-full p-1 cursor-pointer transition-all duration-300"
                        >
                            <div className={`absolute w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
                                isDarkMode ? 'translate-x-8' : 'translate-x-0'
                            }`}></div>
                            <span className={`text-xs font-medium absolute left-2 transition-opacity duration-300 ${
                                !isDarkMode ? 'opacity-100' : 'opacity-0'
                            }`}>☀️</span>
                            <span className={`text-xs font-medium absolute right-2 transition-opacity duration-300 ${
                                isDarkMode ? 'opacity-100' : 'opacity-0'
                            }`}>🌙</span>
                        </button>
                    </div>
                
                    <button 
                        className="relative text-white cursor-pointer py-3 px-8 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
                        onClick={() => scrollToSection("contact")}
                    >
                        {/* Gradient Background */}
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-xl"></div>
                        {/* Hover Reflection Effect */}
                        <div className="absolute inset-3 bg-gradient-to-r from-green-400 to-green-700 round-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md group-hover:scale-110"></div>
                        <span className="relative z-10">Contact me</span>
                    </button>
                </div>

                {/* Mobile Menu Button - Enhanced with box and gradient */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="lg:hidden relative z-10 text-gray-600 dark:text-gray-200 cursor-pointer w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-300 hover:scale-105 group"
                >
                    {/* Gradient Box Background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-green-700/20 rounded-xl border border-green-400/30"></div>
                    {/* Hover Reflection */}
                    <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-sm"></div>
                    
                    <span className="text-xl font-bold relative z-10">
                        {isMenuOpen ? '✕' : '☰'}
                    </span>
                </button>
            </nav>
            
            {/* Mobile Menu - Enhanced with gradient effects */}
            {isMenuOpen && (
                <div className="lg:hidden relative mt-4 rounded-2xl overflow-hidden animate-fadeIn">
                    {/* Gradient Background Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-green-700/5 backdrop-blur-lg"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-green-400/5 to-green-700/5 border border-green-400/20 rounded-2xl"></div>
                    
                    <div className="relative z-10 py-6 px-4">
                        {/* Mobile Theme Toggle */}
                        <div className="flex items-center justify-center mb-4">
                            <button
                                onClick={toggleTheme}
                                className="relative w-16 h-8 flex items-center bg-gray-300 dark:bg-gray-700 rounded-full p-1 cursor-pointer transition-all duration-300"
                            >
                                <div className={`absolute w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
                                    isDarkMode ? 'translate-x-8' : 'translate-x-0'
                                }`}></div>
                                <span className={`text-xs font-medium absolute left-2 transition-opacity duration-300 ${
                                    !isDarkMode ? 'opacity-100' : 'opacity-0'
                                }`}>☀️</span>
                                <span className={`text-xs font-medium absolute right-2 transition-opacity duration-300 ${
                                    isDarkMode ? 'opacity-100' : 'opacity-0'
                                }`}>🌙</span>
                            </button>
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
                            
                            {/* Mobile Contact Button with Gradient */}
                            <button 
                                className="relative mt-4 text-white px-6 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 group"
                                onClick={() => scrollToSection("contact")}
                            >
                                {/* Gradient Background */}
                                <div className="absolute inset-0 bg-green-500 rounded-xl"></div>
                                {/* Hover Reflection */}
                                <div className="absolute inset-1 bg-green-700 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md group-hover:scale-110"></div>
                                <span className="relative z-10">Contact me</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Login Popup - Centered with Cancel Button */}
            {isLoginOpen && (
                <div className="fixed mt-50 inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div 
                        ref={loginPopupRef}
                        className="relative bg-white dark:bg-gray-900 border border-green-400/30 rounded-2xl w-full max-w-md mx-auto"
                    >
                        {/* Gradient Border Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-green-700/20 rounded-2xl opacity-20 blur-sm"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 to-green-700/10 rounded-2xl opacity-10"></div>
                        <div className="absolute inset-[1px] bg-white dark:bg-gray-900 rounded-2xl"></div>
                        
                        <div className="relative z-10 p-8">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center bg-gradient-to-r from-green-400 to-green-700 bg-clip-text text-transparent">
                                Login to Dashboard
                            </h2>
                            
                            <form onSubmit={handleLogin} className="space-y-4">
                                <div>
                                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
                                        Username
                                    </label>
                                    <input
                                        type="text"
                                        name="username"
                                        value={loginData.username}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-all duration-300"
                                        placeholder="Enter username"
                                        required
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={loginData.password}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-all duration-300"
                                        placeholder="Enter password"
                                        required
                                    />
                                </div>

                                {loginError && (
                                    <div className="text-red-400 text-sm text-center bg-red-400/10 py-2 px-4 rounded-xl border border-red-400/30">
                                        {loginError}
                                    </div>
                                )}

                                {/* Buttons Container */}
                                <div className="flex gap-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={handleCancel}
                                        className="flex-1 relative text-gray-700 dark:text-gray-300 cursor-pointer py-3 px-8 rounded-xl font-semibold transition-all duration-300 hover:scale-105 group border border-gray-400 dark:border-gray-600 hover:border-gray-600 dark:hover:border-gray-400"
                                    >
                                        <span className="relative z-10">Cancel</span>
                                    </button>
                                    
                                    <button
                                        type="submit"
                                        className="flex-1 relative text-white cursor-pointer py-3 px-8 rounded-xl font-semibold transition-all duration-300 hover:scale-105 group"
                                    >
                                        {/* Gradient Background */}
                                        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-xl"></div>
                                        {/* Hover Reflection Effect */}
                                        <div className="absolute inset-3 bg-gradient-to-r from-green-400 to-green-700 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md group-hover:scale-110"></div>
                                        <span className="relative z-10">Login</span>
                                    </button>
                                </div>
                            </form>

                            {/* Demo credentials hint */}
                            <div className="mt-6 text-center text-gray-600 dark:text-gray-400 text-sm">
                                <p>Demo credentials:</p>
                                <p>Username: <span className="text-green-400">admin</span></p>
                                <p>Password: <span className="text-green-400">password</span></p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}

export default Header;