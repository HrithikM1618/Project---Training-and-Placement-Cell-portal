import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, User, Sparkles, MessageCircle, ChevronRight, Loader2 } from 'lucide-react';
import { useAiMentor } from '../../hooks/useAiMentor';
import Button from '../ui/Button';
import Card from '../ui/Card';

const AiMentorWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            id: 1,
            role: 'assistant',
            content: "Hi there! I'm your **AI Career Mentor**. I'm here to analyze your profile, suggest career paths, and help you land your dream job! What's on your mind?",
            suggestions: ["Analyze my profile", "Top trending roles", "Cloud engineering roadmap"]
        }
    ]);
    const [input, setInput] = useState('');
    const chatEndRef = useRef(null);
    const aiMentorMutation = useAiMentor();

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async (text = input) => {
        const messageText = text || input;
        if (!messageText.trim() || aiMentorMutation.isPending) return;

        const userMessage = { id: `user-${messages.length}`, role: 'user', content: messageText };
        setMessages(prev => [...prev, userMessage]);
        setInput('');

        try {
            const response = await aiMentorMutation.mutateAsync(messageText);
            const aiMessage = {
                id: `ai-${messages.length + 1}`,
                role: 'assistant',
                content: response.message,
                suggestions: response.suggestions,
                type: response.type
            };
            setMessages(prev => [...prev, aiMessage]);
        } catch {
            setMessages(prev => [...prev, {
                id: `error-${messages.length + 1}`,
                role: 'assistant',
                content: "I'm having a bit of trouble connecting to my brain. Please try again in a moment! 🚧"
            }]);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="mb-4 w-[400px] max-w-[calc(100vw-2rem)] h-[600px] max-h-[80vh] flex flex-col"
                    >
                        <Card className="flex-1 flex flex-col overflow-hidden shadow-2xl border-primary-500/20 glass-morphism">
                            {/* Header */}
                            <div className="p-4 bg-gradient-to-r from-primary-600/20 to-secondary-600/20 border-b border-white/10 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-primary-500/20 rounded-lg">
                                        <Bot className="w-5 h-5 text-primary-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white text-sm">AI Career Mentor</h3>
                                        <div className="flex items-center gap-1.5">
                                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                                            <span className="text-[10px] text-gray-400 uppercase tracking-wider">Online & Thinking</span>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Chat Area */}
                            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-gray-950/20">
                                {messages.map((msg) => (
                                    <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                                        <div className={`flex gap-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                            <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${msg.role === 'user' ? 'bg-secondary-500/20' : 'bg-primary-500/20'
                                                }`}>
                                                {msg.role === 'user' ? <User className="w-4 h-4 text-secondary-400" /> : <Bot className="w-4 h-4 text-primary-400" />}
                                            </div>
                                            <div className={`p-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'user'
                                                ? 'bg-secondary-600 text-white rounded-tr-none'
                                                : 'bg-white/5 border border-white/10 text-gray-200 rounded-tl-none'
                                                }`}>
                                                <div
                                                    className="prose prose-sm prose-invert max-w-none"
                                                    dangerouslySetInnerHTML={{
                                                        __html: msg.content
                                                            .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
                                                            .replace(/🔹/g, '<span class="text-primary-400 mr-2">🔹</span>')
                                                            .replace(/✅/g, '<span class="text-green-400 mr-2">✅</span>')
                                                            .replace(/⚠️/g, '<span class="text-yellow-400 mr-2">⚠️</span>')
                                                            .replace(/❗️/g, '<span class="text-red-400 mr-2">❗️</span>')
                                                            .replace(/•/g, '<span class="text-gray-500 mr-2">•</span>')
                                                            .replace(/\n/g, '<br/>')
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        {/* Suggestions */}
                                        {msg.role === 'assistant' && msg.suggestions && (
                                            <div className="flex flex-wrap gap-2 mt-3 ml-10">
                                                {msg.suggestions.map((suggestion, idx) => (
                                                    <button
                                                        key={idx}
                                                        onClick={() => handleSend(suggestion)}
                                                        className="text-[11px] px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:bg-primary-500/10 hover:border-primary-500/30 hover:text-primary-400 transition-all font-medium"
                                                    >
                                                        {suggestion}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                                {aiMentorMutation.isPending && (
                                    <div className="flex items-start gap-2 max-w-[85%]">
                                        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center">
                                            <Bot className="w-4 h-4 text-primary-400" />
                                        </div>
                                        <div className="p-3 bg-white/5 border border-white/10 text-gray-400 rounded-2xl rounded-tl-none flex items-center gap-2">
                                            <Loader2 className="w-3 h-3 animate-spin text-primary-500" />
                                            <span className="text-xs italic">Consulting portal data...</span>
                                        </div>
                                    </div>
                                )}
                                <div ref={chatEndRef} />
                            </div>

                            {/* Input */}
                            <div className="p-4 border-t border-white/10 bg-white/5">
                                <form
                                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                                    className="relative"
                                >
                                    <input
                                        type="text"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        placeholder="Ask your career mentor..."
                                        disabled={aiMentorMutation.isPending}
                                        className="w-full bg-gray-950/50 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/30 transition-all disabled:opacity-50"
                                    />
                                    <button
                                        type="submit"
                                        disabled={!input.trim() || aiMentorMutation.isPending}
                                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary-600 hover:bg-primary-500 rounded-lg text-white transition-colors disabled:opacity-50 disabled:bg-gray-800"
                                    >
                                        <Send className="w-4 h-4" />
                                    </button>
                                </form>
                                <p className="text-[10px] text-center text-gray-500 mt-2 flex items-center justify-center gap-1">
                                    <Sparkles className="w-3 h-3" /> Powered by Placement AI
                                </p>
                            </div>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`
                    w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-300
                    ${isOpen
                        ? 'bg-gray-800 text-white rotate-90'
                        : 'bg-gradient-to-br from-primary-600 to-secondary-600 text-white ring-4 ring-primary-500/10'
                    }
                `}
            >
                {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-7 h-7" />}
                {!isOpen && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-primary-500"></span>
                    </span>
                )}
            </motion.button>
        </div>
    );
};

export default AiMentorWidget;
