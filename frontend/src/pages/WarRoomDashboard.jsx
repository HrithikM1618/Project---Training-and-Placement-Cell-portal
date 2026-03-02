import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Calendar, Zap, Bell, Sparkles, Send, Megaphone, PartyPopper } from 'lucide-react';
import { subscribeToTopic, stompClient } from '../services/socket';
import useAuthStore from '../store/authStore';
import axios from '../lib/axios';
import toast from 'react-hot-toast';

const WarRoomDashboard = () => {
    const { user } = useAuthStore();
    const [events, setEvents] = useState([]);
    const [showConfetti, setShowConfetti] = useState(false);
    const [celebrationMessage, setCelebrationMessage] = useState('');
    const [message, setMessage] = useState('');
    const [isBroadcasting, setIsBroadcasting] = useState(false);
    const scrollRef = useRef(null);

    const isAdminOrCompany = user?.role === 'ADMIN' || user?.role === 'COMPANY';

    const triggerConfetti = (customMsg) => {
        setCelebrationMessage(customMsg || "CONGRATULATIONS! 🎉");
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 8000);
    };

    const handleNewEvent = React.useCallback((event) => {
        setEvents(prev => [event, ...prev].slice(0, 50));

        if (event.type === 'PLACEMENT' || event.type === 'CELEBRATION') {
            triggerConfetti(event.type === 'CELEBRATION' ? event.message : null);
        }
    }, []);

    const handleBroadcast = async (e) => {
        e.preventDefault();
        if (!message.trim()) return;

        setIsBroadcasting(true);
        try {
            await axios.post('/war-room/broadcast', { message });
            setMessage('');
            toast.success('Battle update broadcasted!');
        } catch (error) {
            toast.error('Failed to broadcast message');
        } finally {
            setIsBroadcasting(false);
        }
    };

    const handleCelebrate = async () => {
        try {
            await axios.post('/war-room/celebrate', { message: `MASSIVE ACHIEVEMENT UNLOCKED! 🚀` });
            toast.success('Celebration triggered globally!');
        } catch (error) {
            toast.error('Only Admins can trigger global celebrations');
        }
    };

    useEffect(() => {
        let subscription = null;

        const setupSubscription = () => {
            if (stompClient?.connected) {
                subscription = subscribeToTopic('/topic/war-room', (event) => {
                    handleNewEvent(event);
                });
            } else {
                setTimeout(setupSubscription, 2000);
            }
        };

        setupSubscription();

        return () => {
            if (subscription) subscription.unsubscribe();
        };
    }, [handleNewEvent]);

    return (
        <div className="min-h-screen bg-slate-950 text-white p-8 relative overflow-hidden">
            {/* Animated Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-600/20 blur-[120px] rounded-full animate-pulse" />
            </div>

            {/* Confetti Overlay */}
            <AnimatePresence>
                {showConfetti && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="fixed inset-0 pointer-events-none z-50 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px]"
                    >
                        <motion.div
                            animate={{ rotate: [0, -5, 5, -5, 0], scale: [1, 1.1, 1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="text-6xl md:text-8xl font-black text-center px-4 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500"
                        >
                            {celebrationMessage.toUpperCase()}
                        </motion.div>
                        <div className="flex gap-4 mt-8">
                            {[1, 2, 3, 4, 5].map(i => <PartyPopper key={i} className="w-12 h-12 text-yellow-400 animate-bounce" style={{ animationDelay: `${i * 0.2}s` }} />)}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-red-600 rounded-xl shadow-lg shadow-red-900/50 animate-pulse">
                        <Zap className="w-8 h-8 text-white fill-white" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-black tracking-tight uppercase italic flex items-center gap-2">
                            Placement War Room
                            <span className="text-xs not-italic bg-red-500 px-2 py-0.5 rounded ml-2">LIVE</span>
                        </h1>
                        <p className="text-slate-400 font-medium">Real-time Command Hub & Achievement Tracker</p>
                    </div>
                </div>

                <div className="flex gap-3">
                    {user?.role === 'ADMIN' && (
                        <>
                            <button
                                onClick={handleCelebrate}
                                className="flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-400 hover:to-orange-500 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-orange-900/20 transition-all active:scale-95"
                            >
                                <PartyPopper className="w-4 h-4" /> Global Celebration
                            </button>
                            <button
                                onClick={async () => {
                                    try {
                                        await axios.post('/war-room/seed-placement');
                                        toast.success('Placement seeded! Watch the feed 🚀');
                                    } catch (err) {
                                        toast.error('Seeding failed');
                                    }
                                }}
                                className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-900/20 transition-all active:scale-95 text-white"
                            >
                                <Trophy className="w-4 h-4" /> Seed Placement
                            </button>
                        </>
                    )}
                    <div className="bg-slate-900 border border-slate-800 px-6 py-3 rounded-2xl flex items-center gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Hub Active</span>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Main Event Ticker */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <Bell className="w-5 h-5 text-blue-400" />
                            Tactical Feed
                        </h2>
                        <span className="text-xs text-slate-500 font-mono italic">Monitoring all channels...</span>
                    </div>

                    <div className="space-y-4 max-h-[75vh] overflow-y-auto pr-4 custom-scrollbar" ref={scrollRef}>
                        <AnimatePresence initial={false}>
                            {events.length === 0 ? (
                                <div className="bg-slate-900/20 border-2 border-slate-800/50 border-dashed rounded-[2rem] p-20 text-center">
                                    <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 opacity-50">
                                        <Zap className="w-8 h-8 text-slate-500" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-500 mb-1 italic">Awaiting Intel...</h3>
                                    <p className="text-slate-600">The next achievement will be broadcasted here.</p>
                                </div>
                            ) : (
                                events.map((event, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -50, scale: 0.95 }}
                                        animate={{ opacity: 1, x: 0, scale: 1 }}
                                        className={`p-6 rounded-[2rem] border-2 transition-all ${event.type === 'PLACEMENT' ? 'bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border-blue-500/30' :
                                            event.type === 'CELEBRATION' ? 'bg-gradient-to-r from-yellow-900/40 to-orange-900/40 border-yellow-500/30' :
                                                event.type === 'ANNOUNCEMENT' ? 'bg-slate-900/80 border-purple-500/30' :
                                                    'bg-slate-900/50 border-slate-800'
                                            } relative group`}
                                    >
                                        <div className="flex items-start gap-5">
                                            <div className={`p-4 rounded-2xl ${event.type === 'PLACEMENT' ? 'bg-blue-500/20 text-blue-400' :
                                                event.type === 'CELEBRATION' ? 'bg-yellow-500/20 text-yellow-400' :
                                                    event.type === 'ANNOUNCEMENT' ? 'bg-purple-500/20 text-purple-400' :
                                                        'bg-slate-800 text-slate-400'
                                                }`}>
                                                {event.type === 'PLACEMENT' ? <Trophy /> :
                                                    event.type === 'CELEBRATION' ? <PartyPopper /> :
                                                        event.type === 'ANNOUNCEMENT' ? <Megaphone /> :
                                                            <Calendar />}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-center mb-1">
                                                    <span className={`text-[10px] font-black uppercase tracking-[0.2em] font-mono ${event.type === 'PLACEMENT' ? 'text-blue-400' :
                                                        event.type === 'CELEBRATION' ? 'text-yellow-400' :
                                                            event.type === 'ANNOUNCEMENT' ? 'text-purple-400' :
                                                                'text-slate-500'
                                                        }`}>
                                                        {event.type}
                                                    </span>
                                                    <span className="text-[10px] text-slate-600 font-black">
                                                        {new Date(event.timestamp).toLocaleTimeString()}
                                                    </span>
                                                </div>
                                                <p className={`text-2xl font-black italic tracking-tight leading-tight mb-2 ${event.type === 'CELEBRATION' ? 'text-yellow-100' : 'text-white'
                                                    }`}>
                                                    {event.message}
                                                </p>
                                                <div className="flex items-center gap-3">
                                                    {event.companyName && (
                                                        <span className="bg-black/40 px-3 py-1 rounded-full text-[10px] font-black uppercase text-slate-400 border border-slate-800">
                                                            {event.companyName}
                                                        </span>
                                                    )}
                                                    {event.studentName && event.type !== 'ANNOUNCEMENT' && (
                                                        <span className="flex items-center gap-1 text-[10px] font-black uppercase text-primary-400">
                                                            <Sparkles className="w-3 h-3" />
                                                            {event.studentName}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Sidebar Stats / Commander Console */}
                <div className="space-y-8">
                    {isAdminOrCompany && (
                        <div className="bg-slate-900 border border-purple-500/20 rounded-[2rem] p-8 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-focus-within:opacity-30 transition-opacity">
                                <Megaphone className="w-20 h-20 text-purple-400" />
                            </div>
                            <h3 className="text-lg font-black uppercase tracking-widest mb-6 text-purple-400 flex items-center gap-2">
                                <Megaphone className="w-5 h-5" />
                                Tactical Console
                            </h3>
                            <form onSubmit={handleBroadcast} className="space-y-4">
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Enter battle update..."
                                    className="w-full bg-black/40 border-2 border-slate-800 rounded-2xl p-4 text-sm font-bold placeholder:text-slate-700 focus:border-purple-500/50 focus:ring-0 transition-all"
                                    rows="4"
                                />
                                <button
                                    type="submit"
                                    disabled={isBroadcasting || !message.trim()}
                                    className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-black py-4 rounded-2xl shadow-xl shadow-purple-900/30 transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-xs"
                                >
                                    <Send className="w-4 h-4" />
                                    {isBroadcasting ? 'Broadcasting...' : 'Dispatch Update'}
                                </button>
                            </form>
                            <p className="text-[10px] text-slate-500 mt-4 font-black uppercase tracking-wider text-center">
                                Logged in as: {user.role === 'ADMIN' ? 'Commander' : 'Company Rep'}
                            </p>
                        </div>
                    )}

                    <div className="bg-slate-900/50 border border-slate-800 rounded-[2rem] p-8">
                        <h3 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-slate-500">Fleet Intel</h3>
                        <div className="space-y-8">
                            <div>
                                <div className="flex justify-between items-end mb-2">
                                    <span className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Placements Today</span>
                                    <span className="text-4xl font-black text-blue-500 italic">
                                        {events.filter(e => e.type === 'PLACEMENT').length}
                                    </span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: '65%' }}
                                        className="h-full bg-blue-500"
                                    />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between items-end mb-2">
                                    <span className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Active Ops</span>
                                    <span className="text-4xl font-black text-purple-500 italic">
                                        {events.filter(e => e.type === 'INTERVIEW').length}
                                    </span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: '40%' }}
                                        className="h-full bg-purple-500"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-800 to-blue-900 rounded-[2rem] p-8 relative overflow-hidden group border border-blue-400/20 shadow-2xl shadow-blue-500/10">
                        <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                        <h3 className="text-white font-black text-3xl mb-2 italic tracking-tighter uppercase">Be History.</h3>
                        <p className="text-blue-100/60 text-[10px] font-black uppercase tracking-widest mb-8 leading-relaxed">
                            Complete your Skill Roadmap and join the achievement ticker!
                        </p>
                        <button className="w-full bg-white text-blue-950 font-black py-5 rounded-2xl shadow-2xl hover:bg-slate-100 active:scale-95 transition-all uppercase tracking-widest text-[10px]">
                            Ascend Now
                        </button>
                    </div>
                </div>
            </div>

            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #1e293b;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #334155;
                }
            `}</style>
        </div>
    );
};

export default WarRoomDashboard;
