import React from 'react';
import { FaRobot } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const AIChatButton = ({ isDarkMode = true }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/ai-chat');
    };

    return (
        <motion.button
            onClick={handleClick}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 group"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1, type: 'spring' }}
        >
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a60a4] to-[#064473] rounded-full"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a60a4] to-[#064473] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md group-hover:scale-110"></div>
            
            {/* Robot Icon */}
            <FaRobot className="text-white text-xl relative z-10" />
            
            {/* Pulse Animation */}
            <div className="absolute inset-0 animate-ping opacity-20 bg-gradient-to-r from-[#0a60a4] to-[#064473] rounded-full"></div>
            
            {/* Tooltip */}
            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                Chat with AI Assistant
            </div>
        </motion.button>
    );
};

export default AIChatButton;