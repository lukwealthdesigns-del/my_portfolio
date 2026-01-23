import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { FaRobot, FaPaperPlane, FaUser, FaArrowLeft, FaInfoCircle, FaLightbulb, FaShieldAlt, FaTimes, FaStar, FaCode, FaProjectDiagram, FaGraduationCap, FaEnvelope, FaBriefcase, FaHeart } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { sendMessage } from '../api/chatService'; // Import the chat service

const AIChatPage = () => {
    const { isDarkMode } = useTheme();
    const navigate = useNavigate();
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "👋 Hello! I'm Lukman's AI assistant. I can tell you about his skills, projects, experience, and help answer questions about his work. How can I help you today?",
            sender: 'ai',
            timestamp: new Date(),
            type: 'greeting'
        }
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [showInfo, setShowInfo] = useState(false);
    const [isBackendAvailable, setIsBackendAvailable] = useState(true);
    const messagesEndRef = useRef(null);

    // Lukman's Information Database (Kept for fallback functionality)
    const lukmanInfo = {
        personal: {
            name: "Lukman Adebayo Ibrahim (Lukwealth)",
            dob: "November 14th",
            nationality: "Nigerian",
            location: "Abeokuta, Ogun State, Nigeria",
            languages: ["English (Fluent)", "Yoruba (Fluent)"],
            traits: ["Honest", "Trustworthy", "Quick Learner", "Creative", "Adaptable"],
            interests: ["AI Development", "Design", "Coding", "Astronomy", "Music", "Football", "Volleyball"],
            pets: "Cat owner",
            philosophy: "Believes in continuous growth and making positive impact through technology"
        },
        
        contact: {
            email: "lukwealthdev@gmail.com",
            phone: "+2347085125588",
            linkedin: "linkedin.com/in/lukman-ibrahim-21ba67276",
            github: "github.com/lukwealthdesigns-del",
            portfolio: "behance.net/lukmanibrahim9",
            twitter: "x.com/lukwealthdesign"
        },
        
        professional: {
            title: "AI Developer",
            summary: "AI Developer with 5+ years of combined experience in graphic design, teaching, frontend development, and AI engineering. Specializes in Python, machine learning, and AI frameworks.",
            currentRole: "AI Developer at Nigeria Communications Commission (NCC)",
            coreCompetencies: ["Python", "AI/ML Development", "Frontend Development", "Problem Solving", "Team Collaboration"],
            careerPreferences: {
                roles: ["AI Developer", "ML Engineer", "Frontend/Full-stack Developer"],
                industries: ["Tech", "Telecommunications", "Healthcare", "FinTech", "EdTech"],
                workStyle: "Remote preferred, Collaborative, Results-oriented",
                availability: "Immediate"
            }
        },
        
        education: {
            hnd: "HND in Pharmaceutical Technology (2024)",
            nd: "ND in Pharmaceutical Technology (2021), GPA: 3.50 (Distinction)",
            certifications: ["UI/UX Design Certification (3MTT, Dec 2025)"],
            achievements: ["3 academic awards", "Successful career transition from pharmaceuticals to AI", "Self-taught programming and frameworks"]
        },
        
        skills: {
            programming: ["Python (Advanced)", "HTML/CSS", "JavaScript", "React"],
            aiFrameworks: ["PyTorch", "Transformers", "LangChain", "LangGraph"],
            web: ["FastAPI", "Uvicorn", "React"],
            databases: ["MySQL"],
            tools: ["Git", "Figma", "Corel Draw", "Photoshop"],
            softSkills: ["Communication", "Adaptability", "Teaching", "Project Management"]
        },
        
        experience: [
            {
                role: "AI Developer",
                company: "Nigeria Communications Commission (NCC)",
                period: "2024–Present",
                description: "Developing AI systems and working on AI applications in telecommunications"
            },
            {
                role: "Frontend Developer",
                company: "Codveda",
                period: "2025",
                description: "Frontend development work"
            },
            {
                role: "Class Teacher",
                company: "Feomaks High School",
                period: "2020–2021",
                description: "Teaching role"
            },
            {
                role: "Graphic Designer",
                company: "Sholabis World",
                period: "2018–2020",
                description: "Graphic design work"
            }
        ],
        
        projects: [
            {
                name: "Wayva",
                description: "Travel Itinerary Generator",
                role: "UI/UX Designer",
                tech: ["UI/UX Design", "Figma"],
                status: "In Progress"
            },
            {
                name: "Reveal",
                description: "Fake Medication Identification System",
                role: "AI Developer",
                tech: ["AI", "Machine Learning", "Python", "LangChain"],
                status: "Active"
            },
            {
                name: "Pharma Verify",
                description: "Drug authentication using AI",
                role: "AI Developer",
                tech: ["React", "Tailwind CSS", "JavaScript", "Langraph"],
                status: "In Progress"
            },
            {
                name: "Library Management System",
                description: "AI-powered chat assistant using natural language processing",
                role: "Full-stack Developer",
                tech: ["HTML", "CSS", "JavaScript"],
                status: "In Progress"
            }
        ],
        
        interests: {
            technical: ["AI Development", "LLM Applications", "RAG Systems", "AI Ethics", "Healthcare AI", "Fake Detection Systems"],
            follows: ["Anthropic", "OpenAI", "Meta", "NVIDIA"],
            communities: ["3MTT Program", "NCC AI Community"]
        }
    };

    // Sample questions for quick access
    const sampleQuestions = [
        "Tell me about Lukman's background",
        "What are his skills?",
        "What projects has he worked on?",
        "What's his work experience?",
        "How can I contact him?",
        "What's he currently working on?",
        "Tell me about his education"
    ];

    // Scroll to bottom of messages
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Fallback response generator (used when backend is unavailable)
    const generateFallbackResponse = (userMessage) => {
        const lowerMessage = userMessage.toLowerCase();
        
        // Greetings and basic questions
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            return "Hello! 👋 I'm Lukman's AI assistant. I can tell you about his professional background, skills, projects, and experience. What would you like to know?";
        }
        
        if (lowerMessage.includes('who are you') || lowerMessage.includes('what are you')) {
            return "I'm an AI assistant representing Lukman Adebayo Ibrahim (Lukwealth). I can provide information about his professional background, skills, projects, and help you connect with him.";
        }
        
        // About Lukman
        if (lowerMessage.includes('who is lukman') || lowerMessage.includes('about lukman') || lowerMessage.includes('tell me about lukman')) {
            return `Lukman Adebayo Ibrahim (also known as Lukwealth) is an AI Developer from Nigeria with 5+ years of combined experience. 

🔹 **Current Role:** ${lukmanInfo.professional.currentRole}
🔹 **Specialization:** Python, Machine Learning, AI Frameworks
🔹 **Location:** ${lukmanInfo.personal.location}
🔹 **Education:** ${lukmanInfo.education.hnd}
🔹 **Interests:** ${lukmanInfo.personal.interests.slice(0, 3).join(', ')}

He's passionate about building intelligent solutions in telecom and healthcare sectors.`;
        }
        
        // Skills
        if (lowerMessage.includes('skill') || lowerMessage.includes('tech') || lowerMessage.includes('expertise')) {
            return `Lukman has a diverse skill set:

🤖 **AI/ML Development:**
• ${lukmanInfo.skills.aiFrameworks.join(', ')}

🐍 **Programming:**
• ${lukmanInfo.skills.programming.join(', ')}

🌐 **Web Development:**
• ${lukmanInfo.skills.web.join(', ')}

🗄️ **Databases:**
• ${lukmanInfo.skills.databases.join(', ')}

🛠️ **Tools:**
• ${lukmanInfo.skills.tools.join(', ')}

🧠 **Soft Skills:**
• ${lukmanInfo.skills.softSkills.join(', ')}`;
        }
        
        // Projects
        if (lowerMessage.includes('project') || lowerMessage.includes('work on')) {
            return `Lukman has worked on several interesting projects:

🎨 **Wayva** - Travel Itinerary Generator
• Role: ${lukmanInfo.projects[0].role}
• Tech: ${lukmanInfo.projects[0].tech.join(', ')}
• Status: ${lukmanInfo.projects[0].status}

🩺 **Reveal** - Fake Medication Identification
• Role: ${lukmanInfo.projects[1].role}
• Tech: ${lukmanInfo.projects[1].tech.join(', ')}
• Status: ${lukmanInfo.projects[1].status}

💊 **Pharma Verify** - Drug Authentication
• Role: ${lukmanInfo.projects[2].role}
• Tech: ${lukmanInfo.projects[2].tech.join(', ')}
• Status: ${lukmanInfo.projects[2].status}

📚 **Library Management System** - AI Chat Assistant
• Role: ${lukmanInfo.projects[3].role}
• Tech: ${lukmanInfo.projects[3].tech.join(', ')}
• Status: ${lukmanInfo.projects[3].status}`;
        }
        
        // Experience
        if (lowerMessage.includes('experience') || lowerMessage.includes('work history') || lowerMessage.includes('job')) {
            return `Lukman's professional experience:

${lukmanInfo.experience.map(exp => 
`🏢 **${exp.role}** at ${exp.company} (${exp.period})
${exp.description}`
).join('\n\n')}`;
        }
        
        // Education
        if (lowerMessage.includes('education') || lowerMessage.includes('degree') || lowerMessage.includes('study')) {
            return `Lukman's educational background:

🎓 ${lukmanInfo.education.hnd}
🎓 ${lukmanInfo.education.nd}
📜 **Certifications:** ${lukmanInfo.education.certifications.join(', ')}

🏆 **Achievements:**
${lukmanInfo.education.achievements.map(ach => `• ${ach}`).join('\n')}`;
        }
        
        // Contact information
        if (lowerMessage.includes('contact') || lowerMessage.includes('email') || lowerMessage.includes('phone') || lowerMessage.includes('reach') || lowerMessage.includes('connect')) {
            let response = `You can connect with Lukman through:

📧 **Email:** ${lukmanInfo.contact.email}`;
            
            if (lowerMessage.includes('phone') || lowerMessage.includes('call') || lowerMessage.includes('number')) {
                response += `\n📱 **Phone:** ${lukmanInfo.contact.phone}`;
            }
            
            response += `\n\n**Professional Profiles:**
🔗 **LinkedIn:** ${lukmanInfo.contact.linkedin}
💻 **GitHub:** ${lukmanInfo.contact.github}
🎨 **Portfolio:** ${lukmanInfo.contact.portfolio}
🐦 **Twitter/X:** ${lukmanInfo.contact.twitter}

He prefers professional communication via email or LinkedIn.`;
            
            return response;
        }
        
        // Location
        if (lowerMessage.includes('where') && lowerMessage.includes('live') || lowerMessage.includes('location') || lowerMessage.includes('based')) {
            return `Lukman is based in ${lukmanInfo.personal.location}. He's originally from Nigeria and is available for remote work opportunities worldwide.`;
        }
        
        // Current work
        if (lowerMessage.includes('current') && lowerMessage.includes('work') || lowerMessage.includes('working on')) {
            return `Currently, Lukman is:
🔹 ${lukmanInfo.professional.currentRole}
🔹 Working on AI systems at NCC
🔹 Developing projects like Wayva (travel itinerary generator) and Reveal (fake medication detection)
🔹 Part of the 3MTT tech program and NCC AI Community

He's actively exploring opportunities in AI development and machine learning engineering.`;
        }
        
        // Interests and hobbies
        if (lowerMessage.includes('interest') || lowerMessage.includes('hobby') || lowerMessage.includes('like to do')) {
            return `Lukman has diverse interests:

💻 **Technical Interests:**
${lukmanInfo.interests.technical.map(interest => `• ${interest}`).join('\n')}

🌟 **Personal Interests:**
${lukmanInfo.personal.interests.map(interest => `• ${interest}`).join('\n')}

🐱 **Personal:** ${lukmanInfo.personal.pets}
🌱 **Philosophy:** ${lukmanInfo.personal.philosophy}`;
        }
        
        // Career preferences
        if (lowerMessage.includes('looking for') || lowerMessage.includes('hire') || lowerMessage.includes('opportunity') || lowerMessage.includes('role')) {
            return `Lukman is actively seeking opportunities in:

🎯 **Preferred Roles:**
${lukmanInfo.professional.careerPreferences.roles.map(role => `• ${role}`).join('\n')}

🏢 **Target Industries:**
${lukmanInfo.professional.careerPreferences.industries.map(ind => `• ${ind}`).join('\n')}

💼 **Work Style:** ${lukmanInfo.professional.careerPreferences.workStyle}
✅ **Availability:** ${lukmanInfo.professional.careerPreferences.availability}

He's particularly interested in AI/ML roles in healthcare, telecom, or fintech sectors.`;
        }
        
        // Unrelated questions - redirect to portfolio scope
        const unrelatedKeywords = ['weather', 'time', 'joke', 'sport', 'movie', 'music', 'food', 'restaurant', 'politics', 'news', 'sports', 'entertainment', 'game', 'sport'];
        if (unrelatedKeywords.some(keyword => lowerMessage.includes(keyword))) {
            return "I'm designed to share information about Lukman's professional background and experience. If you're interested in his work in AI development, machine learning, frontend development, or his projects, I'd be happy to help!";
        }
        
        // Default response for other questions
        return `Thanks for your question about "${userMessage}". I'm Lukman's AI assistant and I can help you learn about:

• His background and professional experience
• Technical skills and expertise
• Projects he's worked on
• Education and certifications
• How to contact or connect with him
• His career interests and preferences

Could you be more specific about what aspect you'd like to know about?`;
    };

    // Get AI response from backend or fallback
    const getAIResponse = async (userMessage) => {
        setIsTyping(true);
        
        try {
            // Try to get response from backend API
            const backendResponse = await sendMessage(userMessage);
            
            if (backendResponse && backendResponse !== "Failed to get response from AI.") {
                setIsBackendAvailable(true);
                setIsTyping(false);
                return backendResponse;
            } else {
                // If backend fails, use fallback with simulated delay
                setIsBackendAvailable(false);
                await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700));
                const fallbackResponse = generateFallbackResponse(userMessage);
                setIsTyping(false);
                return fallbackResponse;
            }
        } catch (error) {
            console.error("Error getting AI response:", error);
            
            // If backend fails, use fallback with simulated delay
            setIsBackendAvailable(false);
            await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700));
            const fallbackResponse = generateFallbackResponse(userMessage);
            setIsTyping(false);
            return fallbackResponse;
        }
    };

    // Handle sending a message
    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!inputMessage.trim()) return;

        const userMessage = inputMessage.trim();
        setInputMessage('');

        // Add user message
        const newUserMessage = {
            id: messages.length + 1,
            text: userMessage,
            sender: 'user',
            timestamp: new Date()
        };
        setMessages(prev => [...prev, newUserMessage]);

        // Get AI response
        const aiResponse = await getAIResponse(userMessage);
        
        // Add AI response
        const newAiMessage = {
            id: messages.length + 2,
            text: aiResponse,
            sender: 'ai',
            timestamp: new Date()
        };
        setMessages(prev => [...prev, newAiMessage]);
    };

    // Handle sample question click
    const handleSampleQuestion = async (question) => {
        setInputMessage(question);
        // Simulate send after a short delay
        setTimeout(() => {
            handleSendMessage({ preventDefault: () => {} });
        }, 100);
    };

    // Handle clear chat
    const handleClearChat = () => {
        setMessages([
            {
                id: 1,
                text: "👋 Hello! I'm Lukman's AI assistant. I can tell you about his skills, projects, experience, and help answer questions about his work. How can I help you today?",
                sender: 'ai',
                timestamp: new Date(),
                type: 'greeting'
            }
        ]);
        setIsBackendAvailable(true); // Reset backend availability on new chat
    };

    // Handle back to home
    const handleBackToHome = () => {
        navigate('/');
    };

    return (
        <div className={`min-h-screen transition-colors duration-300 ${
            isDarkMode ? 'bg-gradient-to-br from-black via-gray-900 to-black' : 'bg-gradient-to-br from-gray-50 to-white'
        }`}>
            {/* Back Button */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
                <button
                    onClick={handleBackToHome}
                    className={`flex items-center gap-2 transition-colors group mb-6 ${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
                >
                    <FaArrowLeft className="group-hover:-translate-x-1 transition-transform duration-300" />
                    Back to Portfolio
                </button>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                {/* Page Header */}
                <div className="text-center mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-3 mb-4"
                    >
                        <div className={`w-16 h-16 rounded-full ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} flex items-center justify-center`}>
                            <FaRobot className="text-white text-2xl" />
                        </div>
                        <div className="text-left">
                            <h1 className={`text-3xl sm:text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                AI Chat Assistant
                            </h1>
                            <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                Learn about Lukman's work and experience
                            </p>
                        </div>
                    </motion.div>
                    
                    <p className={`max-w-2xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        Ask questions about Lukman's skills, projects, experience, or how to connect with him.
                    </p>
                    
                    {/* Connection Status */}
                    {!isBackendAvailable && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-2"
                        >
                            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm ${isDarkMode ? 'bg-yellow-900/30 text-yellow-400' : 'bg-yellow-100 text-yellow-800'}`}>
                                <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
                                Using local knowledge base (Backend AI temporarily unavailable)
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Chat Container */}
                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Left Panel - Info & Quick Actions */}
                    <div className="lg:w-1/4">
                        <div className={`rounded-2xl p-6 mb-6 ${isDarkMode ? 'bg-gray-800/50' : 'bg-gray-100/50'}`}>
                            <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                <FaInfoCircle className={isDarkMode ? 'text-blue-400' : 'text-[#064473]'} />
                                About This Assistant
                            </h3>
                            <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} mb-4`}>
                                I'm an AI assistant trained on Lukman's professional portfolio. I can answer questions about his background, skills, projects, and experience.
                            </p>
                            
                            <div className="flex items-center gap-2 mb-3">
                                <div className={`w-2 h-2 rounded-full ${isBackendAvailable ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                                <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                    {isBackendAvailable ? 'Connected to AI backend' : 'Using local knowledge base'}
                                </span>
                            </div>
                            
                            <button
                                onClick={() => setShowInfo(!showInfo)}
                                className={`text-sm w-full py-2 px-4 rounded-lg ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'} transition-colors mb-4`}
                            >
                                {showInfo ? 'Hide Details' : 'Show Portfolio Details'}
                            </button>
                            
                            {showInfo && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} space-y-2`}
                                >
                                    <p>• 5+ years professional experience</p>
                                    <p>• AI Developer at Nigeria Communications Commission</p>
                                    <p>• Skilled in Python, React, AI frameworks</p>
                                    <p>• Multiple project portfolio</p>
                                    <p>• Available for opportunities</p>
                                </motion.div>
                            )}
                        </div>
                        
                        {/* Quick Actions */}
                        <div className={`rounded-2xl p-6 ${isDarkMode ? 'bg-gray-800/50' : 'bg-gray-100/50'}`}>
                            <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                <FaLightbulb className={isDarkMode ? 'text-blue-400' : 'text-[#064473]'} />
                                Quick Questions
                            </h3>
                            <div className="space-y-2">
                                {sampleQuestions.map((question, index) => (
                                    <button
                                        key={index}
                                        onClick={() => handleSampleQuestion(question)}
                                        className={`w-full text-left text-sm p-3 rounded-lg transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
                                    >
                                        {question}
                                    </button>
                                ))}
                            </div>
                            
                            <button
                                onClick={handleClearChat}
                                className={`w-full mt-4 py-2 px-4 rounded-lg text-white hover:opacity-90 transition-opacity flex items-center justify-center gap-2 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'}`}
                            >
                                <FaTimes className="text-sm" />
                                Start New Chat
                            </button>
                        </div>
                    </div>

                    {/* Right Panel - Chat Interface */}
                    <div className="lg:w-3/4">
                        <div className={`rounded-2xl flex flex-col h-[600px] ${isDarkMode ? 'bg-gray-900 border border-gray-700' : 'bg-white border border-gray-200'} shadow-xl overflow-hidden`}>
                            {/* Chat Header */}
                            <div className={`p-4 border-b ${isDarkMode ? 'bg-gradient-to-r from-blue-400/20 to-blue-600/20' : 'bg-gradient-to-r from-[#064473]/20 to-[#0a60a4]/20'} flex justify-between items-center`}>
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-full ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} flex items-center justify-center`}>
                                        <FaRobot className="text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold">Lukman's AI Assistant</h3>
                                        <p className="text-gray-400 text-sm">
                                            {isBackendAvailable 
                                                ? "Connected to AI backend - Ask me anything!" 
                                                : "Using local knowledge base - Basic questions only"}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className={`flex items-center gap-1 text-sm ${isDarkMode ? 'text-blue-400' : 'text-[#064473]'}`}>
                                        <FaShieldAlt className="text-xs" />
                                        <span></span>
                                    </div>
                                    {!isBackendAvailable && (
                                        <div className={`text-xs px-2 py-1 rounded-full ${isDarkMode ? 'bg-yellow-900/50 text-yellow-400' : 'bg-yellow-100 text-yellow-800'}`}>
                                            Local Mode
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Messages Container */}
                            <div className="flex-1 overflow-y-auto p-4 space-y-4 chat-scrollbar">
                                {messages.map((message) => (
                                    <motion.div
                                        key={message.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div
                                            className={`max-w-[80%] rounded-2xl p-4 ${
                                                message.sender === 'user'
                                                    ? `${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'} text-white rounded-br-none`
                                                    : `${isDarkMode ? 'bg-gray-800 text-gray-100' : 'bg-gray-100 text-gray-800'} rounded-bl-none border-l-4 ${isDarkMode ? 'border-blue-400' : 'border-[#064473]'}`
                                            }`}
                                        >
                                            <div className="flex items-center gap-2 mb-2">
                                                {message.sender === 'ai' ? (
                                                    <FaRobot className={isDarkMode ? 'text-blue-400' : 'text-[#064473]'} />
                                                ) : (
                                                    <FaUser className="text-white/80" />
                                                )}
                                                <span className={`text-xs ${message.sender === 'ai' ? (isDarkMode ? 'text-gray-400' : 'text-gray-600') : 'text-white/80'}`}>
                                                    {message.sender === 'ai' ? 'Lukman\'s AI Assistant' : 'You'}
                                                </span>
                                            </div>
                                            <div className="whitespace-pre-wrap text-sm sm:text-base leading-relaxed">
                                                {message.text}
                                            </div>
                                            <div className={`text-xs ${message.sender === 'ai' ? (isDarkMode ? 'text-gray-500' : 'text-gray-500') : 'text-white/60'} mt-2 text-right`}>
                                                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                                
                                {/* Typing Indicator */}
                                {isTyping && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="flex justify-start"
                                    >
                                        <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'} rounded-2xl rounded-bl-none p-4 border-l-4 ${isDarkMode ? 'border-blue-400' : 'border-[#064473]'}`}>
                                            <div className="flex items-center gap-3">
                                                <div className="flex gap-1">
                                                    <div className={`w-2 h-2 rounded-full animate-bounce ${isDarkMode ? 'bg-blue-400' : 'bg-[#064473]'}`} style={{ animationDelay: '0ms' }}></div>
                                                    <div className={`w-2 h-2 rounded-full animate-bounce ${isDarkMode ? 'bg-blue-400' : 'bg-[#064473]'}`} style={{ animationDelay: '150ms' }}></div>
                                                    <div className={`w-2 h-2 rounded-full animate-bounce ${isDarkMode ? 'bg-blue-400' : 'bg-[#064473]'}`} style={{ animationDelay: '300ms' }}></div>
                                                </div>
                                                <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                                    {isBackendAvailable ? 'typing...' : 'Processing locally...'}
                                                </span>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                                
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input Area */}
                            <form onSubmit={handleSendMessage} className={`p-4 border-t ${isDarkMode ? 'border-gray-800' : 'border-gray-200'}`}>
                                <div className="flex gap-3">
                                    <input
                                        type="text"
                                        value={inputMessage}
                                        onChange={(e) => setInputMessage(e.target.value)}
                                        placeholder="Type your question about Lukman's background, skills, projects, or experience..."
                                        className={`flex-1 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 ${isDarkMode ? 'bg-gray-800 text-white placeholder-gray-500 focus:ring-blue-400 focus:border-transparent' : 'bg-gray-100 text-gray-800 placeholder-gray-500 focus:ring-[#064473] focus:border-transparent'}`}
                                        disabled={isTyping}
                                    />
                                    <button
                                        type="submit"
                                        disabled={isTyping || !inputMessage.trim()}
                                        className={`text-white rounded-xl px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity flex items-center gap-2 ${isDarkMode ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gradient-to-r from-[#064473] to-[#0a60a4]'}`}
                                    >
                                        <FaPaperPlane />
                                        Send
                                    </button>
                                </div>
                                
                                {/* Chat Stats */}
                                <div className="flex justify-between items-center mt-3">
                                    <span className={`text-sm ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                        {messages.length - 1} messages in this chat
                                    </span>
                                    <span className={`text-sm ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                        {isBackendAvailable ? 'Connected to AI backend' : 'Using local knowledge'}
                                    </span>
                                </div>
                            </form>
                        </div>
                        
                        {/* Info Footer */}
                        <div className="mt-4 text-center">
                            <p className={`text-sm ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                {isBackendAvailable 
                                    ? "Connected to AI backend. Responses are powered by advanced language models." 
                                    : "Currently using local knowledge base. Some features may be limited."}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Add custom scrollbar styles */}
            <style jsx>{`
                .chat-scrollbar::-webkit-scrollbar {
                    width: 8px;
                }
                .chat-scrollbar::-webkit-scrollbar-track {
                    background: ${isDarkMode ? '#1f2937' : '#f3f4f6'};
                    border-radius: 4px;
                }
                .chat-scrollbar::-webkit-scrollbar-thumb {
                    background: ${isDarkMode ? '#3b82f6' : '#064473'};
                    border-radius: 4px;
                }
                .chat-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: ${isDarkMode ? '#2563eb' : '#0a60a4'};
                }
            `}</style>
        </div>
    );
};

export default AIChatPage;