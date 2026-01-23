import React, { useState, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { FaEnvelope, FaBehance, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaTimes, FaCheck, FaExclamationTriangle, FaPaperPlane } from 'react-icons/fa';
import emailjs from 'emailjs-com';

function Contact() {
    const { isDarkMode } = useTheme();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [errors, setErrors] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [popupMessage, setPopupMessage] = useState('');
    const [popupType, setPopupType] = useState('');
    
    const formRef = useRef();

    const EMAILJS_SERVICE_ID = 'service_epccmpd';
    const EMAILJS_TEMPLATE_ID = 'template_dl0ipva';
    const EMAILJS_USER_ID = 'UDqo8UtcT6rpBw460';

    const BACKEND_URL = 'http://localhost:8000/api/contact/submit';

    const validateForm = () => {
        const newErrors = {
            name: '',
            email: '',
            subject: '',
            message: ''
        };

        let isValid = true;

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
            isValid = false;
        } else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
            isValid = false;
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
            isValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
            isValid = false;
        }

        if (!formData.subject.trim()) {
            newErrors.subject = 'Subject is required';
            isValid = false;
        } else if (formData.subject.trim().length < 5) {
            newErrors.subject = 'Subject must be at least 5 characters';
            isValid = false;
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
            isValid = false;
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'Message must be at least 10 characters';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });

        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ''
            });
        }
    };

    const showNotification = (message, type) => {
        setPopupMessage(message);
        setPopupType(type);
        setShowPopup(true);
        
        setTimeout(() => {
            setShowPopup(false);
        }, 5000);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            showNotification('Please fix the errors in the form', 'error');
            return;
        }

        setIsSubmitting(true);

        try {
            console.log('Sending request to:', BACKEND_URL);
            console.log('Request data:', formData);

            const response = await fetch(BACKEND_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            console.log('Response status:', response.status);
            console.log('Response ok:', response.ok);

            let result;
            try {
                const responseText = await response.text();
                console.log('Response text:', responseText);
                
                if (responseText) {
                    result = JSON.parse(responseText);
                } else {
                    result = { success: false, detail: 'Empty response from server' };
                }
            } catch (parseError) {
                console.error('Error parsing response:', parseError);
                result = { success: false, detail: 'Invalid response from server' };
            }

            if (response.ok && result.success) {
                showNotification(result.message || 'Message sent successfully!', 'success');
                
                setFormData({ name: '', email: '', subject: '', message: '' });
                setErrors({ name: '', email: '', subject: '', message: '' });
                
                try {
                    await emailjs.sendForm(
                        EMAILJS_SERVICE_ID,
                        EMAILJS_TEMPLATE_ID,
                        e.target,
                        EMAILJS_USER_ID
                    );
                    console.log('Email notification sent successfully');
                } catch (emailError) {
                    console.log('Email notification failed, but message saved to database');
                }
            } else {
                const errorMessage = result.detail || result.message || 'Failed to submit message';
                showNotification(errorMessage, 'error');
                console.error('Server error:', result);
            }
            
        } catch (error) {
            console.error('Network error details:', error);
            
            let errorMessage = 'Network error. Please try again later.';
            
            if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
                errorMessage = 'Cannot connect to server. Please check if your backend is running on localhost:8000.';
            }
            
            showNotification(errorMessage, 'error');
            
            try {
                console.log('Attempting fallback EmailJS send...');
                await emailjs.sendForm(
                    EMAILJS_SERVICE_ID,
                    EMAILJS_TEMPLATE_ID,
                    e.target,
                    EMAILJS_USER_ID
                );
                showNotification('Message sent via email (backend unavailable)', 'success');
                setFormData({ name: '', email: '', subject: '', message: '' });
            } catch (emailError) {
                console.error('EmailJS fallback also failed:', emailError);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const PopupNotification = () => {
        if (!showPopup) return null;

        const bgColor = popupType === 'success' 
            ? (isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]') 
            : 'bg-red-600';
        const Icon = popupType === 'success' ? FaCheck : FaExclamationTriangle;

        return (
            <div className={`fixed top-4 right-4 left-4 sm:left-auto sm:right-4 max-w-md z-50 animate-slideIn`}>
                <div className={`${bgColor} text-white p-4 rounded-xl shadow-2xl flex items-start gap-3 backdrop-blur-sm bg-opacity-95`}>
                    <Icon className="text-xl mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                        <p className="text-sm font-medium">{popupMessage}</p>
                    </div>
                    <button
                        onClick={() => setShowPopup(false)}
                        className="text-white hover:text-gray-200 transition-colors flex-shrink-0"
                    >
                        <FaTimes className="text-lg" />
                    </button>
                </div>
            </div>
        );
    };

    return(
        <section className={`p-4 sm:p-6 lg:p-8 xl:p-10 ${isDarkMode ? 'bg-gradient-to-br from-black via-gray-900 to-black' : 'bg-gradient-to-br from-white via-blue-50 to-white'}`} id="contact">
            <PopupNotification />
            
            <div className={`max-w-7xl mx-auto ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                <h2 className='font-bold text-2xl sm:text-3xl lg:text-4xl text-center mb-4 sm:mb-5'>
                    Get In <span className={`${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} bg-clip-text text-transparent`}>Touch</span>
                </h2>
                <p className={`text-center mb-8 sm:mb-12 lg:mb-16 max-w-2xl mx-auto px-4 sm:px-0 text-sm sm:text-base lg:text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Ready to collaborate on AI projects? Let's discuss how we can work together.
                </p>
                
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 xl:gap-16'>
                    <div className='flex flex-col'>
                        <h3 className={`text-xl sm:text-2xl lg:text-3xl font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                            Let's <span className={`${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} bg-clip-text text-transparent`}>Connect</span>
                        </h3>
                        <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} mb-6 sm:mb-8 lg:mb-10 text-sm sm:text-base lg:text-lg leading-relaxed`}>
                            I'm always interested in discussing AI projects, research opportunities, 
                            or potential collaborations. Feel free to reach out!
                        </p>
                        
                        <div className='flex flex-col gap-4 sm:gap-5 lg:gap-6 mb-6 sm:mb-8 lg:mb-10'>
                            <div className='flex items-center gap-3 sm:gap-4 group'>
                                <div className='relative w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all duration-300'>
                                    <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-full opacity-90`}></div>
                                    <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm`}></div>
                                    <FaEnvelope className='text-lg sm:text-xl text-white relative z-10' />
                                </div>
                                <div>
                                    <h4 className={`font-semibold text-sm sm:text-base ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Email</h4>
                                    <a 
                                        href='mailto:lukwealthdesigns@gmail.com' 
                                        className={`${isDarkMode ? 'text-gray-300 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-400 hover:to-blue-600' : 'text-gray-600 hover:text-transparent hover:bg-gradient-to-r hover:from-[#064473] hover:to-[#0a60a4]'} hover:bg-clip-text transition-all duration-300 text-sm sm:text-base break-all`}
                                    >
                                        lukwealthdesigns@gmail.com
                                    </a>
                                </div>
                            </div>
                            
                            <div className='flex items-center gap-3 sm:gap-4 group'>
                                <div className='relative w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all duration-300'>
                                    <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-full opacity-90`}></div>
                                    <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm`}></div>
                                    <FaPhone className='text-lg sm:text-xl text-white relative z-10' />
                                </div>
                                <div>
                                    <h4 className={`font-semibold text-sm sm:text-base ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Phone</h4>
                                    <p className={`${isDarkMode ? 'text-gray-300 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-400 hover:to-blue-600' : 'text-gray-600 hover:text-transparent hover:bg-gradient-to-r hover:from-[#064473] hover:to-[#0a60a4]'} hover:bg-clip-text transition-all duration-300 text-sm sm:text-base`}>
                                        +234 7085125588
                                    </p>
                                </div>
                            </div>
                            
                            <div className='flex items-center gap-3 sm:gap-4 group'>
                                <div className='relative w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all duration-300'>
                                    <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-full opacity-90`}></div>
                                    <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm`}></div>
                                    <FaMapMarkerAlt className='text-lg sm:text-xl text-white relative z-10' />
                                </div>
                                <div>
                                    <h4 className={`font-semibold text-sm sm:text-base ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Location</h4>
                                    <p className={`${isDarkMode ? 'text-gray-300 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-400 hover:to-blue-600' : 'text-gray-600 hover:text-transparent hover:bg-gradient-to-r hover:from-[#064473] hover:to-[#0a60a4]'} hover:bg-clip-text transition-all duration-300 text-sm sm:text-base`}>
                                        Available for remote work worldwide
                                    </p>
                                </div>
                            </div>
                        </div>
                        
                        <div className='flex gap-3 sm:gap-4'>
                            {[
                                { href: "https://www.linkedin.com/in/lukman-ibrahim-21ba67276", icon: <FaLinkedin />, label: "LinkedIn" },
                                { href: "https://github.com/lukwealthdesigns-del", icon: <FaGithub />, label: "GitHub" },
                                { href: "https://www.behance.net/lukmanibrahim9", icon: <FaBehance />, label: "Behance" }
                            ].map((social, index) => (
                                <a 
                                    key={index}
                                    href={social.href}
                                    className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    aria-label={social.label}
                                >
                                    <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-full opacity-80`}></div>
                                    <div className={`absolute inset-[1px] ${isDarkMode ? 'bg-black' : 'bg-white'} rounded-full group-hover:bg-transparent transition-all duration-300`}></div>
                                    <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm`}></div>
                                    
                                    <div className={`text-lg sm:text-xl ${isDarkMode ? 'text-gray-200' : 'text-gray-600'} group-hover:text-white relative z-10 transition-colors duration-300`}>
                                        {social.icon}
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                    
                    <div className='relative p-6 sm:p-8 lg:p-10 rounded-3xl transition-all duration-500 hover:shadow-2xl'>
                        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-3xl opacity-20 blur-sm`}></div>
                        <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-3xl opacity-10`}></div>
                        <div className={`absolute inset-[1px] ${isDarkMode ? 'bg-gray-900' : 'bg-white'} rounded-3xl`}></div>
                        
                        <form ref={formRef} onSubmit={handleSubmit} className='relative z-10 space-y-4 sm:space-y-5 lg:space-y-6'>
                            <div>
                                <label htmlFor="name" className={`block text-sm sm:text-base font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'} mb-2`}>
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl focus:outline-none transition-all duration-200 text-sm sm:text-base ${
                                        errors.name 
                                            ? 'border-2 border-red-500 bg-red-500/10 text-red-200 placeholder-red-300' 
                                            : `border-2 ${isDarkMode ? 'border-gray-600 bg-gray-800/50 text-white placeholder-gray-400' : 'border-gray-300 bg-gray-100/50 text-gray-800 placeholder-gray-500'} focus:border-transparent ${isDarkMode ? 'focus:bg-gradient-to-r focus:from-blue-400/20 focus:to-blue-600/20 focus:ring-2 focus:ring-blue-400' : 'focus:bg-gradient-to-r focus:from-[#064473]/20 focus:to-[#0a60a4]/20 focus:ring-2 focus:ring-[#064473]'}`
                                    }`}
                                    placeholder="Enter your full name"
                                />
                                {errors.name && (
                                    <p className="mt-2 text-sm text-red-400 flex items-center gap-2">
                                        <FaExclamationTriangle className="text-xs" />
                                        {errors.name}
                                    </p>
                                )}
                            </div>
                            
                            <div>
                                <label htmlFor="email" className={`block text-sm sm:text-base font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'} mb-2`}>
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl focus:outline-none transition-all duration-200 text-sm sm:text-base ${
                                        errors.email 
                                            ? 'border-2 border-red-500 bg-red-500/10 text-red-200 placeholder-red-300' 
                                            : `border-2 ${isDarkMode ? 'border-gray-600 bg-gray-800/50 text-white placeholder-gray-400' : 'border-gray-300 bg-gray-100/50 text-gray-800 placeholder-gray-500'} focus:border-transparent ${isDarkMode ? 'focus:bg-gradient-to-r focus:from-blue-400/20 focus:to-blue-600/20 focus:ring-2 focus:ring-blue-400' : 'focus:bg-gradient-to-r focus:from-[#064473]/20 focus:to-[#0a60a4]/20 focus:ring-2 focus:ring-[#064473]'}`
                                    }`}
                                    placeholder="Enter your email address"
                                />
                                {errors.email && (
                                    <p className="mt-2 text-sm text-red-400 flex items-center gap-2">
                                        <FaExclamationTriangle className="text-xs" />
                                        {errors.email}
                                    </p>
                                )}
                            </div>
                            
                            <div>
                                <label htmlFor="subject" className={`block text-sm sm:text-base font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'} mb-2`}>
                                    Subject *
                                </label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl focus:outline-none transition-all duration-200 text-sm sm:text-base ${
                                        errors.subject 
                                            ? 'border-2 border-red-500 bg-red-500/10 text-red-200 placeholder-red-300' 
                                            : `border-2 ${isDarkMode ? 'border-gray-600 bg-gray-800/50 text-white placeholder-gray-400' : 'border-gray-300 bg-gray-100/50 text-gray-800 placeholder-gray-500'} focus:border-transparent ${isDarkMode ? 'focus:bg-gradient-to-r focus:from-blue-400/20 focus:to-blue-600/20 focus:ring-2 focus:ring-blue-400' : 'focus:bg-gradient-to-r focus:from-[#064473]/20 focus:to-[#0a60a4]/20 focus:ring-2 focus:ring-[#064473]'}`
                                    }`}
                                    placeholder="What is this regarding?"
                                />
                                {errors.subject && (
                                    <p className="mt-2 text-sm text-red-400 flex items-center gap-2">
                                        <FaExclamationTriangle className="text-xs" />
                                        {errors.subject}
                                    </p>
                                )}
                            </div>
                            
                            <div>
                                <label htmlFor="message" className={`block text-sm sm:text-base font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'} mb-2`}>
                                    Message *
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="5"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl focus:outline-none transition-all duration-200 resize-vertical text-sm sm:text-base ${
                                        errors.message 
                                            ? 'border-2 border-red-500 bg-red-500/10 text-red-200 placeholder-red-300' 
                                            : `border-2 ${isDarkMode ? 'border-gray-600 bg-gray-800/50 text-white placeholder-gray-400' : 'border-gray-300 bg-gray-100/50 text-gray-800 placeholder-gray-500'} focus:border-transparent ${isDarkMode ? 'focus:bg-gradient-to-r focus:from-blue-400/20 focus:to-blue-600/20 focus:ring-2 focus:ring-blue-400' : 'focus:bg-gradient-to-r focus:from-[#064473]/20 focus:to-[#0a60a4]/20 focus:ring-2 focus:ring-[#064473]'}`
                                    }`}
                                    placeholder="Tell me about your project or inquiry..."
                                ></textarea>
                                {errors.message && (
                                    <p className="mt-2 text-sm text-red-400 flex items-center gap-2">
                                        <FaExclamationTriangle className="text-xs" />
                                        {errors.message}
                                    </p>
                                )}
                            </div>
                            
                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className="relative w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 group overflow-hidden"
                            >
                                <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-xl transition-all duration-300 ${
                                    isSubmitting ? 'opacity-50' : 'opacity-90'
                                }`}></div>
                                <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md group-hover:scale-110`}></div>
                                
                                <span className="relative z-10 flex items-center justify-center gap-3 text-white">
                                    {isSubmitting ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <FaPaperPlane className="group-hover:translate-x-1 transition-transform duration-300" />
                                            Send Message
                                        </>
                                    )}
                                </span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes slideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                .animate-slideIn {
                    animation: slideIn 0.3s ease-out;
                }
            `}</style>
        </section>
    )
}

export default Contact;