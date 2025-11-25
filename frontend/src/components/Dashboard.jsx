import React, { useState, useEffect } from 'react';
import { 
    FaEnvelope, 
    FaEye, 
    FaReply, 
    FaSearch, 
    FaFilter, 
    FaSync, 
    FaUser, 
    FaCalendar,
    FaTimes,
    FaPaperPlane
} from 'react-icons/fa';

// Backend API base URL
const API_BASE_URL = 'http://localhost:8000';

const Dashboard = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedContact, setSelectedContact] = useState(null);
    const [replyMessage, setReplyMessage] = useState('');
    const [stats, setStats] = useState({});
    const [error, setError] = useState('');
    const [activeModal, setActiveModal] = useState(null); // 'view' or 'reply'

    // Fetch all contacts
    const fetchContacts = async () => {
        try {
            setError('');
            const response = await fetch(`${API_BASE_URL}/api/contacts`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            setContacts(data);
        } catch (error) {
            console.error('Error fetching contacts:', error);
            setError(`Failed to fetch contacts: ${error.message}`);
            setContacts([]);
        } finally {
            setLoading(false);
        }
    };

    // Fetch stats
    const fetchStats = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/stats`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            setStats(data);
        } catch (error) {
            console.error('Error fetching stats:', error);
            setStats({
                total_contacts: 0,
                status_counts: [],
                recent_contacts: 0
            });
        }
    };

    useEffect(() => {
        fetchContacts();
        fetchStats();
    }, []);

    // Update contact status
    const updateStatus = async (contactId, status) => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/contacts/${contactId}/status?status=${status}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                }
            });
            
            if (response.ok) {
                fetchContacts();
                fetchStats();
            } else {
                throw new Error('Failed to update status');
            }
        } catch (error) {
            console.error('Error updating status:', error);
            alert('Failed to update status');
        }
    };

    // Send reply
    const sendReply = async (contactId) => {
        if (!replyMessage.trim()) {
            alert('Please enter a reply message');
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/api/contacts/${contactId}/reply`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    reply_message: replyMessage
                })
            });

            if (response.ok) {
                setReplyMessage('');
                setSelectedContact(null);
                setActiveModal(null);
                fetchContacts();
                fetchStats();
                alert('Reply sent successfully!');
            } else {
                throw new Error('Failed to send reply');
            }
        } catch (error) {
            console.error('Error sending reply:', error);
            alert('Failed to send reply');
        }
    };

    // Filter contacts based on search and status
    const filteredContacts = contacts.filter(contact => {
        const matchesSearch = contact.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            contact.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            contact.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            contact.message?.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesStatus = statusFilter === 'all' || contact.status === statusFilter;
        
        return matchesSearch && matchesStatus;
    });

    // Format date
    const formatDate = (dateString) => {
        if (!dateString) return 'Unknown date';
        try {
            return new Date(dateString).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        } catch (error) {
            return 'Invalid date';
        }
    };

    // Get status badge color
    const getStatusColor = (status) => {
        switch (status) {
            case 'new': return 'bg-blue-500';
            case 'read': return 'bg-green-500';
            case 'replied': return 'bg-purple-500';
            default: return 'bg-gray-500';
        }
    };

    // Truncate message for preview
    const truncateMessage = (message, length = 100) => {
        if (!message) return 'No message';
        if (message.length <= length) return message;
        return message.substring(0, length) + '...';
    };

    // Open view modal
    const openViewModal = (contact) => {
        setSelectedContact(contact);
        setActiveModal('view');
        if (contact.status === 'new') {
            updateStatus(contact.id, 'read');
        }
    };

    // Open reply modal
    const openReplyModal = (contact) => {
        setSelectedContact(contact);
        setReplyMessage('');
        setActiveModal('reply');
    };

    // Close all modals
    const closeModals = () => {
        setSelectedContact(null);
        setActiveModal(null);
        setReplyMessage('');
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center">
                <div className="text-white text-xl">Loading dashboard...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                        Contact Messages <span className="bg-gradient-to-r from-green-400 to-green-700 bg-clip-text text-transparent">Dashboard</span>
                    </h1>
                    <p className="text-gray-400">Manage and respond to all contact form submissions</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <div className="bg-gray-800 rounded-xl p-6 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm">Total Messages</p>
                                <p className="text-2xl font-bold">{stats.total_contacts || 0}</p>
                            </div>
                            <FaEnvelope className="text-green-400 text-2xl" />
                        </div>
                    </div>

                    <div className="bg-gray-800 rounded-xl p-6 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm">New Messages</p>
                                <p className="text-2xl font-bold">
                                    {stats.status_counts?.find(s => s.status === 'new')?.count || 0}
                                </p>
                            </div>
                            <FaEye className="text-blue-400 text-2xl" />
                        </div>
                    </div>

                    <div className="bg-gray-800 rounded-xl p-6 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm">Replied</p>
                                <p className="text-2xl font-bold">
                                    {stats.status_counts?.find(s => s.status === 'replied')?.count || 0}
                                </p>
                            </div>
                            <FaReply className="text-purple-400 text-2xl" />
                        </div>
                    </div>

                    <div className="bg-gray-800 rounded-xl p-6 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm">Recent (7 days)</p>
                                <p className="text-2xl font-bold">{stats.recent_contacts || 0}</p>
                            </div>
                            <FaCalendar className="text-green-700 text-2xl" />
                        </div>
                    </div>
                </div>

                {/* Filters and Search */}
                <div className="bg-gray-800 rounded-xl p-6 mb-6">
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                        <div className="relative flex-1 w-full">
                            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search by name, email, subject, or message..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-green-400 focus:outline-none"
                            />
                        </div>

                        <div className="flex gap-4 items-center">
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="bg-gray-700 text-white rounded-lg border border-gray-600 px-4 py-2 focus:border-green-400 focus:outline-none"
                            >
                                <option value="all">All Status</option>
                                <option value="new">New</option>
                                <option value="read">Read</option>
                                <option value="replied">Replied</option>
                            </select>

                            <button
                                onClick={() => {
                                    fetchContacts();
                                    fetchStats();
                                }}
                                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                            >
                                <FaSync />
                                Refresh
                            </button>
                        </div>
                    </div>
                </div>

                {/* Contacts Table */}
                <div className="bg-gray-800 rounded-xl overflow-hidden">
                    {filteredContacts.length === 0 ? (
                        <div className="p-8 text-center text-gray-400">
                            <FaEnvelope className="text-4xl mx-auto mb-4 opacity-50" />
                            <p>No contact messages found</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-white">
                                <thead className="bg-gray-700">
                                    <tr>
                                        <th className="px-4 py-4 text-left">Contact</th>
                                        <th className="px-4 py-4 text-left">Subject</th>
                                        <th className="px-4 py-4 text-left">Message Preview</th>
                                        <th className="px-4 py-4 text-left">Date</th>
                                        <th className="px-4 py-4 text-left">Status</th>
                                        <th className="px-4 py-4 text-left">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredContacts.map((contact) => (
                                        <tr key={contact.id} className="border-b border-gray-700 hover:bg-gray-750 transition-colors">
                                            <td className="px-4 py-4">
                                                <div>
                                                    <div className="font-semibold text-sm">{contact.name || 'No Name'}</div>
                                                    <div className="text-gray-400 text-xs">{contact.email || 'No Email'}</div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-4">
                                                <div className="max-w-xs text-sm" title={contact.subject}>
                                                    {contact.subject || 'No Subject'}
                                                </div>
                                            </td>
                                            <td className="px-4 py-4">
                                                <div 
                                                    className="max-w-md text-sm text-gray-300 cursor-pointer hover:text-white transition-colors"
                                                    title="Click to view full message"
                                                    onClick={() => openViewModal(contact)}
                                                >
                                                    {truncateMessage(contact.message, 80)}
                                                </div>
                                            </td>
                                            <td className="px-4 py-4 text-xs text-gray-400">
                                                {formatDate(contact.created_at)}
                                            </td>
                                            <td className="px-4 py-4">
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(contact.status)}`}>
                                                    {contact.status || 'unknown'}
                                                </span>
                                            </td>
                                            <td className="px-4 py-4">
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => openViewModal(contact)}
                                                        className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition-colors"
                                                        title="View Message"
                                                    >
                                                        <FaEye />
                                                    </button>
                                                    <button
                                                        onClick={() => openReplyModal(contact)}
                                                        className="bg-purple-500 hover:bg-purple-600 text-white p-2 rounded-lg transition-colors"
                                                        title="Reply"
                                                    >
                                                        <FaReply />
                                                    </button>
                                                    {contact.status !== 'replied' && (
                                                        <button
                                                            onClick={() => updateStatus(contact.id, 'replied')}
                                                            className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg transition-colors"
                                                            title="Mark as Replied"
                                                        >
                                                            <FaReply />
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* View Message Modal */}
            {activeModal === 'view' && selectedContact && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-gray-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-700">
                            <div className="flex justify-between items-center">
                                <h3 className="text-xl font-bold text-white">Message Details</h3>
                                <button
                                    onClick={closeModals}
                                    className="text-gray-400 hover:text-white"
                                >
                                    <FaTimes className="text-xl" />
                                </button>
                            </div>
                        </div>
                        
                        <div className="p-6 space-y-6">
                            {/* Sender Info */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-700 rounded-full flex items-center justify-center">
                                        <FaUser className="text-white" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-white">{selectedContact.name}</div>
                                        <div className="text-gray-400 text-sm">{selectedContact.email}</div>
                                    </div>
                                </div>
                                <div className="text-sm text-gray-400">
                                    <div>Sent: {formatDate(selectedContact.created_at)}</div>
                                    <div>Status: <span className={`${getStatusColor(selectedContact.status)} px-2 py-1 rounded-full text-xs`}>{selectedContact.status}</span></div>
                                </div>
                            </div>

                            {/* Subject */}
                            <div>
                                <label className="text-gray-400 text-sm">Subject</label>
                                <div className="text-white font-semibold mt-1">{selectedContact.subject}</div>
                            </div>

                            {/* Message */}
                            <div>
                                <label className="text-gray-400 text-sm">Message</label>
                                <div className="text-white mt-2 bg-gray-700 rounded-lg p-4 whitespace-pre-wrap max-h-96 overflow-y-auto">
                                    {selectedContact.message}
                                </div>
                            </div>

                            {/* Client Info */}
                            <div className="text-sm text-gray-400">
                                <div>IP: {selectedContact.ip_address || 'Unknown'}</div>
                                <div>User Agent: {selectedContact.user_agent || 'Unknown'}</div>
                            </div>
                        </div>

                        <div className="p-6 border-t border-gray-700 flex justify-end gap-3">
                            <button
                                onClick={closeModals}
                                className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
                            >
                                Close
                            </button>
                            <button
                                onClick={() => {
                                    setActiveModal('reply');
                                    setReplyMessage('');
                                }}
                                className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                            >
                                <FaReply />
                                Reply to Message
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Reply Modal with Original Message */}
            {activeModal === 'reply' && selectedContact && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-gray-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-700">
                            <div className="flex justify-between items-center">
                                <h3 className="text-xl font-bold text-white">Reply to {selectedContact.name}</h3>
                                <button
                                    onClick={closeModals}
                                    className="text-gray-400 hover:text-white"
                                >
                                    <FaTimes className="text-xl" />
                                </button>
                            </div>
                        </div>
                        
                        <div className="p-6 space-y-6">
                            {/* Original Message Section */}
                            <div className="bg-gray-700 rounded-lg p-4">
                                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                                    <FaUser className="text-green-400" />
                                    Original Message from {selectedContact.name}
                                </h4>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-sm">
                                    <div>
                                        <span className="text-gray-400">Email:</span>
                                        <span className="text-white ml-2">{selectedContact.email}</span>
                                    </div>
                                    <div>
                                        <span className="text-gray-400">Subject:</span>
                                        <span className="text-white ml-2">{selectedContact.subject}</span>
                                    </div>
                                </div>
                                
                                <div className="mb-3">
                                    <span className="text-gray-400 text-sm">Message:</span>
                                    <div className="text-white mt-2 bg-gray-600 rounded p-3 whitespace-pre-wrap max-h-48 overflow-y-auto text-sm">
                                        {selectedContact.message}
                                    </div>
                                </div>
                                
                                <div className="text-xs text-gray-400">
                                    Sent: {formatDate(selectedContact.created_at)}
                                </div>
                            </div>

                            {/* Reply Input Section */}
                            <div>
                                <label className="block text-gray-400 text-sm mb-2 font-semibold">
                                    Your Reply to {selectedContact.name}
                                </label>
                                <textarea
                                    value={replyMessage}
                                    onChange={(e) => setReplyMessage(e.target.value)}
                                    rows="8"
                                    className="w-full bg-gray-700 text-white rounded-lg border border-gray-600 p-4 focus:border-green-400 focus:outline-none resize-vertical"
                                    placeholder={`Type your reply to ${selectedContact.name}...\n\nYou can reference their original message above.`}
                                />
                                <div className="text-xs text-gray-400 mt-2">
                                    This reply will be saved and the contact status will be updated to "replied"
                                </div>
                            </div>
                        </div>

                        <div className="p-6 border-t border-gray-700 flex justify-between items-center">
                            <button
                                onClick={() => setActiveModal('view')}
                                className="px-4 py-2 text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                            >
                                <FaEye />
                                View Message Only
                            </button>
                            
                            <div className="flex gap-3">
                                <button
                                    onClick={closeModals}
                                    className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => sendReply(selectedContact.id)}
                                    disabled={!replyMessage.trim()}
                                    className="bg-green-500 hover:bg-green-600 disabled:bg-gray-600 text-white px-6 py-2 rounded-lg transition-colors flex items-center gap-2"
                                >
                                    <FaPaperPlane />
                                    Send Reply
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;