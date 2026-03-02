import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, Users, GraduationCap, Building2 } from 'lucide-react';
import Card from '../../components/ui/Card';

const Login = () => {
    return (
        <div className="min-h-screen flex items-center justify-center p-8 relative overflow-hidden">
            <div className="absolute inset-0 animated-gradient opacity-20" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-3xl relative z-10"
            >
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold gradient-text mb-4">
                        Welcome to PlacementHub
                    </h1>
                    <p className="text-xl text-gray-300">
                        Please select your role to continue
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Student Card */}
                    <Link to="/login/student">
                        <motion.div
                            whileHover={{ scale: 1.03, y: -5 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Card className="h-full p-8 flex flex-col items-center text-center cursor-pointer hover:border-primary-500/50 transition-colors group">
                                <div className="w-16 h-16 rounded-2xl bg-primary-500/10 flex items-center justify-center mb-6 group-hover:bg-primary-500/20 transition-colors">
                                    <GraduationCap className="w-8 h-8 text-primary-400" />
                                </div>
                                <h2 className="text-xl font-bold text-white mb-2">Student</h2>
                                <p className="text-xs text-gray-400">
                                    Apply for jobs and manage your profile.
                                </p>
                            </Card>
                        </motion.div>
                    </Link>

                    {/* Alumni Card */}
                    <Link to="/login/alumni">
                        <motion.div
                            whileHover={{ scale: 1.03, y: -5 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Card className="h-full p-8 flex flex-col items-center text-center cursor-pointer hover:border-amber-500/50 transition-colors group">
                                <div className="w-16 h-16 rounded-2xl bg-amber-500/10 flex items-center justify-center mb-6 group-hover:bg-amber-500/20 transition-colors">
                                    <Users className="w-8 h-8 text-amber-400" />
                                </div>
                                <h2 className="text-xl font-bold text-white mb-2">Alumni</h2>
                                <p className="text-xs text-gray-400">
                                    Share experiences and mentor students.
                                </p>
                            </Card>
                        </motion.div>
                    </Link>

                    {/* Admin Card */}
                    <Link to="/login/company">
                        <motion.div
                            whileHover={{ scale: 1.03, y: -5 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Card className="h-full p-8 flex flex-col items-center text-center cursor-pointer hover:border-secondary-500/50 transition-colors group">
                                <div className="w-16 h-16 rounded-2xl bg-secondary-500/10 flex items-center justify-center mb-6 group-hover:bg-secondary-500/20 transition-colors">
                                    <Building2 className="w-8 h-8 text-secondary-400" />
                                </div>
                                <h2 className="text-xl font-bold text-white mb-2">Admin</h2>
                                <p className="text-xs text-gray-400">
                                    Manage jobs and portal operations.
                                </p>
                            </Card>
                        </motion.div>
                    </Link>
                </div>

                <div className="mt-12 text-center">
                    <p className="text-gray-400">
                        Don&apos;t have an account yet?{' '}
                        <Link to="/register" className="text-white hover:text-primary-400 font-medium underline-offset-4 hover:underline transition-all">
                            Register now
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
