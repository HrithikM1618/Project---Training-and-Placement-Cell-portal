import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { MessageSquare, Send, Sparkles, User, Bot, HelpCircle, CheckCircle2 } from 'lucide-react';
import axios from '../../lib/axios';
import Card from '../ui/Card';
import Button from '../ui/Button';

const AiPrepChat = ({ interviewId }) => {
    const [messages, setMessages] = useState([
        { role: 'assistant', text: "Hello! I'm your AI Interview Coach. Let's get you ready for your upcoming interview. What area would you like to focus on first?", type: 'text' }
    ]);
    const [input, setInput] = useState('');

    const { data: hints } = useQuery({
        queryKey: ['prep-hints', interviewId],
        queryFn: async () => {
            const res = await axios.get(`/ai/interview/${interviewId}/prep`);
            return res.data;
        }
    });

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { role: 'user', text: input, type: 'text' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Simulate AI thinking and response
        setTimeout(() => {
            const botMsg = {
                role: 'assistant',
                text: "That's a great focus area. Based on the job description, you should definitely prepare for questions regarding system design. Would you like a practice technical question?",
                type: 'text'
            };
            setMessages(prev => [...prev, botMsg]);
        }, 800);
    };

    const addPracticeQuestion = (type) => {
        if (!hints) return;
        const pool = type === 'technical' ? hints.technicalQuestions : hints.behavioralQuestions;
        const question = pool[Math.floor(Math.random() * pool.length)];

        setMessages(prev => [...prev, {
            role: 'assistant',
            text: `[Practice ${type.toUpperCase()}] ${question}`,
            type: 'question'
        }]);
    };

    return (
        <Card className="flex flex-col h-[500px] overflow-hidden bg-gray-900/50 border-white/5">
            {/* Header */}
            <div className="p-4 border-b border-white/5 bg-white/3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary-500/20">
                        <Bot className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                        <h3 className="font-bold text-white text-sm">AI Interview Coach</h3>
                        <p className="text-[10px] text-primary-400 uppercase tracking-widest font-bold">Active Assistant</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => addPracticeQuestion('technical')}
                        className="text-[10px] font-bold px-2 py-1 bg-white/5 hover:bg-white/10 rounded border border-white/10 text-gray-400 transition-colors"
                    >
                        + Tech Prompt
                    </button>
                    <button
                        onClick={() => addPracticeQuestion('behavioral')}
                        className="text-[10px] font-bold px-2 py-1 bg-white/5 hover:bg-white/10 rounded border border-white/10 text-gray-400 transition-colors"
                    >
                        + Behavioral Prompt
                    </button>
                </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
                {messages.map((m, idx) => (
                    <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                            <div className={`mt-1 shrink-0 w-8 h-8 rounded-full flex items-center justify-center border ${m.role === 'assistant' ? 'bg-primary-500/10 border-primary-500/20' : 'bg-white/5 border-white/10'
                                }`}>
                                {m.role === 'assistant' ? <Sparkles className="w-4 h-4 text-primary-400" /> : <User className="w-4 h-4 text-gray-400" />}
                            </div>
                            <div className={`p-3 rounded-2xl text-sm leading-relaxed ${m.role === 'assistant'
                                    ? m.type === 'question'
                                        ? 'bg-amber-500/10 text-amber-200 border border-amber-500/20'
                                        : 'bg-white/5 text-gray-300 border border-white/5'
                                    : 'bg-primary-600 text-white'
                                }`}>
                                {m.text}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 border-t border-white/5 bg-white/3">
                <div className="relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask for advice or request a question..."
                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-200 focus:outline-none focus:border-primary-500/50 transition-all placeholder:text-gray-600"
                    />
                    <button
                        type="submit"
                        className="absolute right-2 top-2 p-1.5 bg-primary-500 hover:bg-primary-600 rounded-lg text-white transition-all shadow-lg shadow-primary-500/20"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </div>
            </form>
        </Card>
    );
};

export default AiPrepChat;
