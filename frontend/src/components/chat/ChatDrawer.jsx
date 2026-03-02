import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChatStore } from '../../store/chatStore';
import { useChatContacts, useChatHistory, useSendMessage } from '../../hooks/useChat';

import { MessageSquare, X, Send, User, ChevronLeft, Loader2 } from 'lucide-react';
import Button from '../ui/Button';

const ChatDrawer = () => {
    const { isOpen, closeChat, activeRecipient, setActiveRecipient } = useChatStore();
    const { data: contacts, isLoading: contactsLoading } = useChatContacts();
    const { data: history, isLoading: historyLoading } = useChatHistory(activeRecipient?.id || activeRecipient?.userId);
    const sendMessageMutation = useSendMessage();

    const [messageInput, setMessageInput] = useState('');
    const messagesEndRef = useRef(null);

    // Auto-scroll to bottom of messages
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!messageInput.trim() || !activeRecipient) return;

        sendMessageMutation.mutate({
            userId: activeRecipient.id || activeRecipient.userId,
            content: messageInput
        });
        setMessageInput('');
    };

    if (!isOpen) return null;



    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 50, scale: 0.95 }}
                className="fixed bottom-4 right-4 z-50 w-full max-w-sm sm:max-w-md bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[600px] max-h-[80vh]"
            >
                {/* Header */}
                <div className="p-4 bg-gray-800 border-b border-gray-700 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        {activeRecipient ? (
                            <button
                                onClick={() => setActiveRecipient(null)}
                                className="p-1 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                        ) : (
                            <MessageSquare className="w-5 h-5 text-primary-400" />
                        )}
                        <h3 className="font-semibold text-white">
                            {activeRecipient ? activeRecipient.name : 'Messages'}
                        </h3>
                    </div>
                    <button
                        onClick={closeChat}
                        className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto bg-gray-900/50">
                    {!activeRecipient ? (
                        // Contacts List View
                        <div className="divide-y divide-gray-800">
                            {contactsLoading ? (
                                <div className="p-8 flex justify-center"><Loader2 className="w-6 h-6 animate-spin text-primary-500" /></div>
                            ) : contacts?.length > 0 ? (
                                contacts.map(contact => (
                                    <div
                                        key={contact.userId}
                                        onClick={() => setActiveRecipient(contact)}
                                        className="p-4 hover:bg-gray-800 cursor-pointer transition-colors flex items-center gap-4"
                                    >
                                        <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                                            <User className="w-5 h-5 text-primary-400" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-baseline mb-1">
                                                <h4 className="text-white font-medium truncate">{contact.name}</h4>
                                                <span className="text-xs text-gray-500">
                                                    {new Date(contact.lastMessageTimestamp).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <p className="text-sm text-gray-400 truncate">{contact.lastMessage}</p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-8 text-center text-gray-500">
                                    <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-20" />
                                    <p>No active conversations yet.</p>
                                </div>
                            )}
                        </div>
                    ) : (
                        // Chat History View
                        <div className="p-4 space-y-4 flex flex-col min-h-full justify-end">
                            {historyLoading ? (
                                <div className="flex justify-center p-4"><Loader2 className="w-6 h-6 animate-spin text-primary-500" /></div>
                            ) : history?.length > 0 ? (
                                history.map(msg => (
                                    <div
                                        key={msg.id}
                                        className={`flex flex-col max-w-[80%] ${msg.isMe ? 'self-end' : 'self-start'}`}
                                    >
                                        <div
                                            className={`px-4 py-2 rounded-2xl ${msg.isMe
                                                ? 'bg-primary-600 text-white rounded-br-sm'
                                                : 'bg-gray-800 text-gray-200 border border-gray-700 rounded-bl-sm'
                                                }`}
                                        >
                                            {msg.content}
                                        </div>
                                        <span className={`text-[10px] text-gray-500 mt-1 ${msg.isMe ? 'text-right' : 'text-left'}`}>
                                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center text-gray-500 py-8">
                                    Send a message to start the conversation!
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>
                    )}
                </div>

                {/* Input Area (Only visible when a recipient is selected) */}
                {activeRecipient && (
                    <div className="p-4 bg-gray-800 border-t border-gray-700">
                        <form onSubmit={handleSend} className="flex gap-2">
                            <input
                                type="text"
                                value={messageInput}
                                onChange={(e) => setMessageInput(e.target.value)}
                                placeholder="Type a message..."
                                className="flex-1 px-4 py-2 bg-gray-900 border border-gray-700 text-white rounded-full focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                            />
                            <Button
                                type="submit"
                                className="rounded-full w-10 h-10 p-0 flex items-center justify-center flex-shrink-0"
                                disabled={!messageInput.trim() || sendMessageMutation.isPending}
                                loading={sendMessageMutation.isPending}
                            >
                                <Send className="w-4 h-4 ml-1" />
                            </Button>
                        </form>
                    </div>
                )}
            </motion.div>
        </AnimatePresence>
    );
};

export default ChatDrawer;
