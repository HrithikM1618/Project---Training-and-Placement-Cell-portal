import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, CheckCheck, Info, CheckCircle, AlertTriangle, XCircle, Sparkles } from 'lucide-react';
import { useNotifications } from '../../hooks/useNotifications';
import { formatDistanceToNow } from 'date-fns';
import useAuthStore from '../../store/authStore';

const typeConfig = {
    INFO: { Icon: Info, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    SUCCESS: { Icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-500/10' },
    WARNING: { Icon: AlertTriangle, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
    ERROR: { Icon: XCircle, color: 'text-red-400', bg: 'bg-red-500/10' },
    SMART_MATCH: { Icon: Sparkles, color: 'text-purple-400', bg: 'bg-purple-500/10' },
};

const NotificationBell = () => {
    const [open, setOpen] = useState(false);
    const { notifications, unreadCount, markAllRead } = useNotifications();
    const { isAuthenticated } = useAuthStore();

    if (!isAuthenticated) return null;

    const handleMarkAllRead = (e) => {
        e.stopPropagation();
        markAllRead();
    };

    return (
        <div className="relative">
            <button
                onClick={() => setOpen(o => !o)}
                className="relative p-2 rounded-lg glass hover:bg-white/10 transition-colors"
                aria-label="Notifications"
            >
                <Bell className="w-5 h-5 text-gray-300" />
                {unreadCount > 0 && (
                    <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center"
                    >
                        {unreadCount > 9 ? '9+' : unreadCount}
                    </motion.span>
                )}
            </button>

            <AnimatePresence>
                {open && (
                    <>
                        {/* Backdrop */}
                        <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />

                        <motion.div
                            initial={{ opacity: 0, y: -8, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -8, scale: 0.96 }}
                            className="absolute right-0 top-12 w-80 z-50 glass border border-white/10 rounded-xl shadow-2xl overflow-hidden"
                        >
                            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                                <h3 className="text-sm font-semibold text-white">Notifications</h3>
                                {unreadCount > 0 && (
                                    <button
                                        onClick={handleMarkAllRead}
                                        className="flex items-center gap-1 text-xs text-primary-400 hover:text-primary-300 transition-colors"
                                    >
                                        <CheckCheck className="w-3 h-3" /> Mark all read
                                    </button>
                                )}
                            </div>

                            <div className="max-h-80 overflow-y-auto">
                                {notifications.length === 0 ? (
                                    <div className="py-8 text-center text-gray-500 text-sm">
                                        <Bell className="w-8 h-8 mx-auto mb-2 opacity-30" />
                                        No notifications yet
                                    </div>
                                ) : (
                                    notifications.slice(0, 15).map(notif => {
                                        const cfg = typeConfig[notif.type] ?? typeConfig.INFO;
                                        return (
                                            <div
                                                key={notif.id}
                                                className={`flex gap-3 px-4 py-3 border-b border-white/5 hover:bg-white/5 transition-colors ${!notif.read ? 'bg-white/5' : ''}`}
                                            >
                                                <div className={`p-1.5 rounded-lg ${cfg.bg} flex-shrink-0 h-fit mt-0.5`}>
                                                    <cfg.Icon className={`w-3.5 h-3.5 ${cfg.color}`} />
                                                </div>
                                                <div className="min-w-0">
                                                    <p
                                                        className="text-sm text-gray-200 leading-snug"
                                                        dangerouslySetInnerHTML={{
                                                            __html: notif.message.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
                                                        }}
                                                    />
                                                    <p className="text-xs text-gray-500 mt-1">
                                                        {formatDistanceToNow(new Date(notif.createdAt), { addSuffix: true })}
                                                    </p>
                                                </div>
                                                {!notif.read && (
                                                    <div className="w-2 h-2 bg-primary-400 rounded-full flex-shrink-0 mt-1.5" />
                                                )}
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default NotificationBell;
