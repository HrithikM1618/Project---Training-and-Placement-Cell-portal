import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Building2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useLogin } from '../../hooks/useAuth';
import useAuthStore from '../../store/authStore';
import toast from 'react-hot-toast';

const CompanyLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const { logout } = useAuthStore();
    const loginMutation = useLogin();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await loginMutation.mutateAsync({ email, password });

            const payload = JSON.parse(atob(data.token.split('.')[1]));
            const role = payload.role || 'STUDENT';

            if (role !== 'COMPANY' && role !== 'ADMIN') {
                toast.error('Access Denied: This portal is for Admins and Companies only.');
                logout();
                return;
            }

            navigate('/company/dashboard');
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
                            <Building2 className="w-8 h-8" /> Admin Login
                        </h1>
                        <p className="text-gray-400">
                            Sign in to manage job postings
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            label="Admin Email"
                            type="email"
                            placeholder="hr@company.com"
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
                            Sign In as Admin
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
                        <Building2 className="w-32 h-32 text-secondary-500 mx-auto opacity-80" />
                    </motion.div>
                    <h2 className="text-4xl font-bold text-white">
                        Find Top Talent
                    </h2>
                    <p className="text-xl text-gray-300 max-w-md mx-auto">
                        Connect with skilled students and grow your team.
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default CompanyLogin;
