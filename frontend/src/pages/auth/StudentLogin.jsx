import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, GraduationCap } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useLogin } from '../../hooks/useAuth';
import useAuthStore from '../../store/authStore';
import toast from 'react-hot-toast';

const StudentLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const { logout } = useAuthStore();
    const loginMutation = useLogin();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await loginMutation.mutateAsync({ email, password });

            // Decoded token logic is handled in useLogin hook, but we need to check role here
            // We can get the user from the store state AFTER the mutation resolves? 
            // Actually useLogin updates the store. Let's check the decoded payload if possible or check store.
            // The useLogin hook returns data which contains the token. logic in hook updates store.

            // Let's manually checks role from the response data if possible or re-read from store
            // The useLogin hook implementation parses the token. 
            // We can just check the store state after a small delay or check the token payload again here for safety
            const payload = JSON.parse(atob(data.token.split('.')[1]));
            const rawRole = payload.role || 'STUDENT';
            const role = String(rawRole).trim();

            console.log('Login Role Check:', { rawRole, role, expected: 'STUDENT' });

            if (role !== 'STUDENT') {
                toast.error(`Access Denied: Role is '${role}'. This portal is for Students only.`);
                logout(); // Logout to clear invalid state
                return;
            }

            navigate('/student/dashboard');
        } catch {
            // Error handled by hook
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Side - Form */}
            <div className="flex-1 flex items-center justify-center p-8">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md"
                >
                    <div className="mb-8">
                        <Link to="/login" className="text-sm text-gray-400 hover:text-white mb-4 block">&larr; Back to Selection</Link>
                        <h1 className="text-4xl font-bold gradient-text mb-2 flex items-center gap-2">
                            <GraduationCap className="w-8 h-8" /> Student Login
                        </h1>
                        <p className="text-gray-400">
                            Sign in to access your student dashboard
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            label="Student Email"
                            type="email"
                            placeholder="student@example.com"
                            icon={Mail}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <Input
                            label="Password"
                            type="password"
                            placeholder="••••••••"
                            icon={Lock}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 rounded border-white/20 bg-white/5 text-primary-600 focus:ring-primary-500"
                                />
                                <span className="text-gray-400">Remember me</span>
                            </label>
                            <Link
                                to="/forgot-password"
                                className="text-primary-400 hover:text-primary-300 transition-colors"
                            >
                                Forgot password?
                            </Link>
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            size="lg"
                            loading={loginMutation.isPending}
                            icon={ArrowRight}
                        >
                            Sign In as Student
                        </Button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-gray-400">
                            Don&apos;t have an account?{' '}
                            <Link
                                to="/register"
                                className="text-primary-400 hover:text-primary-300 font-medium transition-colors"
                            >
                                Register here
                            </Link>
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Right Side - Visual */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="hidden lg:flex flex-1 items-center justify-center p-8 relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800"
            >
                <div className="absolute inset-0 animated-gradient opacity-20" />
                <div className="relative z-10 text-center space-y-6">
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <GraduationCap className="w-32 h-32 text-primary-500 mx-auto opacity-80" />
                    </motion.div>
                    <h2 className="text-4xl font-bold text-white">
                        Build Your Future
                    </h2>
                    <p className="text-xl text-gray-300 max-w-md mx-auto">
                        Access exclusive placement opportunities and kickstart your career.
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default StudentLogin;
