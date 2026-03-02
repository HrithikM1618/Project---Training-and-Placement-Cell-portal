import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, LogOut, Menu, X, User, Briefcase, LayoutDashboard, Calendar, Users, BookOpen, Zap, FileText, ChevronDown, Target, Brain } from 'lucide-react';
import { useState, useRef } from 'react';
import useAuthStore from '../../store/authStore';
import { useLogout } from '../../hooks/useAuth';
import Button from '../ui/Button';
import NotificationBell from './NotificationBell';

const ROLE_DISPLAY_NAMES = {
    STUDENT: 'Student',
    COMPANY: 'Admin',
    ADMIN: 'Super Admin',
    ALUMNI: 'Alumni',
};

const NavDropdown = ({ label, icon: Icon, children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const timeoutRef = useRef(null);

    const handleMouseEnter = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setIsOpen(true);
    };

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => {
            setIsOpen(false);
        }, 150);
    };

    return (
        <div
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <button className="flex items-center gap-1.5 text-gray-300 hover:text-white transition-colors text-sm py-2">
                {Icon && <Icon className="w-4 h-4" />}
                {label}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 mt-1 w-56 glass rounded-xl border border-white/10 shadow-xl overflow-hidden z-50 py-2"
                    >
                        {children}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const DropdownItem = ({ to, icon: Icon, children, onClick, className = "" }) => (
    <Link
        to={to}
        onClick={onClick}
        className={`flex items-center gap-3 px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors ${className}`}
    >
        {Icon && <Icon className="w-4 h-4" />}
        {children}
    </Link>
);

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { user, isAuthenticated } = useAuthStore();
    const logout = useLogout();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const getDashboardLink = () => {
        if (!user) return '/';
        switch (user.role) {
            case 'STUDENT': return '/student/dashboard';
            case 'COMPANY': return '/company/dashboard';
            case 'ADMIN': return '/admin/dashboard';
            case 'ALUMNI': return '/alumni/dashboard';
            default: return '/';
        }
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group shrink-0">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-primary-600 to-secondary-600 group-hover:shadow-glow transition-all duration-300">
                            <GraduationCap className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold gradient-text">PlacementHub</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        {isAuthenticated ? (
                            <>
                                <Link to={getDashboardLink()} className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors text-sm">
                                    <LayoutDashboard className="w-4 h-4" /> Dashboard
                                </Link>


                                {user.role === 'STUDENT' && (
                                    <NavDropdown label="Career" icon={Briefcase}>
                                        <DropdownItem to="/student/applications" icon={Briefcase}>Applications</DropdownItem>
                                        <DropdownItem to="/student/interviews" icon={Calendar}>Interviews</DropdownItem>
                                        <DropdownItem to="/student/resume-optimizer" icon={FileText}>Resume Optimizer</DropdownItem>
                                        <DropdownItem to="/student/ats-checker" icon={Target}>ATS Score Checker</DropdownItem>
                                        <DropdownItem to="/student/skill-gap" icon={Brain}>Skill Matrix</DropdownItem>
                                    </NavDropdown>
                                )}

                                {(user.role === 'STUDENT' || user.role === 'ALUMNI') && (
                                    <NavDropdown label="Community" icon={Users}>
                                        {user.role === 'STUDENT' && (
                                            <DropdownItem to="/student/mentorship" icon={Users}>Mentorship Hub</DropdownItem>
                                        )}
                                        <DropdownItem to="/student/experiences" icon={BookOpen}>Experience Hub</DropdownItem>
                                        <DropdownItem to="/alumni/directory" icon={Users}>Alumni Network</DropdownItem>
                                    </NavDropdown>
                                )}

                                {user.role === 'ADMIN' && (
                                    <NavDropdown label="Management" icon={Briefcase}>
                                        <DropdownItem to="/admin/applications" icon={FileText}>Applications</DropdownItem>
                                        <DropdownItem to="/admin/ranking" icon={Brain}>AI Ranking Hub</DropdownItem>
                                        <DropdownItem to="/admin/dashboard" icon={LayoutDashboard}>System Overview</DropdownItem>
                                    </NavDropdown>
                                )}

                                <Link to="/war-room" className="group flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-red-500/10 transition-all border border-transparent hover:border-red-500/20">
                                    <div className="relative">
                                        <Zap className="w-5 h-5 text-red-500 fill-red-500 group-hover:scale-110 transition-transform" />
                                        <span className="absolute -top-1 -right-1 flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                        </span>
                                    </div>
                                    <span className="font-bold text-white tracking-tight uppercase italic text-sm">War Room</span>
                                </Link>

                                {/* Right Side Actions */}
                                <div className="flex items-center gap-4 ml-4 pl-4 border-l border-white/10">
                                    <NotificationBell />

                                    <NavDropdown
                                        label={
                                            <div className="flex flex-col items-start leading-tight">
                                                <span className="text-xs text-gray-400">{ROLE_DISPLAY_NAMES[user.role] || user.role}</span>
                                                <span className="max-w-[100px] truncate">{user.email.split('@')[0]}</span>
                                            </div>
                                        }
                                        icon={User}
                                    >
                                        <DropdownItem
                                            to={user.role === 'STUDENT' ? '/student/profile' : user.role === 'COMPANY' ? '/company/profile' : '#'}
                                            icon={User}
                                        >
                                            My Profile
                                        </DropdownItem>
                                        <div className="h-px bg-white/10 my-1" />
                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                                        >
                                            <LogOut className="w-4 h-4" /> Logout
                                        </button>
                                    </NavDropdown>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-gray-300 hover:text-white transition-colors">Login</Link>
                                <Link to="/register"><Button size="sm">Get Started</Button></Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg glass hover:bg-white/10 transition-colors"
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass border-t border-white/10 overflow-hidden"
                    >
                        <div className="px-4 py-4 space-y-2">
                            {isAuthenticated ? (
                                <>
                                    <Link to={getDashboardLink()} className="flex items-center gap-2 px-4 py-2.5 rounded-lg hover:bg-white/10 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                                        <LayoutDashboard className="w-4 h-4" /> Dashboard
                                    </Link>

                                    <div className="pt-2 pb-1 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Career</div>
                                    <Link to="/student/applications" className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                                        <Briefcase className="w-4 h-4" /> Applications
                                    </Link>
                                    <Link to="/student/interviews" className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                                        <Calendar className="w-4 h-4" /> Interviews
                                    </Link>
                                    <Link to="/student/ats-checker" className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                                        <Target className="w-4 h-4" /> ATS Checker
                                    </Link>
                                    <Link to="/student/skill-gap" className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                                        <Brain className="w-4 h-4" /> Skill Matrix
                                    </Link>

                                    <div className="pt-2 pb-1 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Community</div>
                                    <Link to="/student/mentorship" className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                                        <Users className="w-4 h-4" /> Mentorship Hub
                                    </Link>
                                    <Link to="/student/experiences" className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                                        <BookOpen className="w-4 h-4" /> Experience Hub
                                    </Link>

                                    <Link to="/war-room" className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30 mt-4 active:scale-95 transition-all" onClick={() => setMobileMenuOpen(false)}>
                                        <Zap className="w-5 h-5 fill-red-400 animate-pulse" />
                                        <span className="font-black italic uppercase tracking-wider text-sm text-white">Live War Room</span>
                                    </Link>

                                    <div className="h-px bg-white/10 my-2" />
                                    <div className="px-4 py-2 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-full bg-primary-600/20">
                                                <User className="w-4 h-4 text-primary-400" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-medium text-white">{user.email.split('@')[0]}</div>
                                                <div className="text-xs text-gray-400">{ROLE_DISPLAY_NAMES[user.role] || user.role}</div>
                                            </div>
                                        </div>
                                        <button onClick={handleLogout} className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                                            <LogOut className="w-5 h-5" />
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition-colors" onClick={() => setMobileMenuOpen(false)}>Login</Link>
                                    <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
                                        <Button size="sm" className="w-full">Get Started</Button>
                                    </Link>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
