import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, Users, TrendingUp, CheckCircle, Sparkles } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Landing = () => {
    const features = [
        {
            icon: Briefcase,
            title: 'Job Opportunities',
            description: 'Access hundreds of placement opportunities from top companies',
        },
        {
            icon: Users,
            title: 'Easy Application',
            description: 'Apply to multiple jobs with a single click',
        },
        {
            icon: TrendingUp,
            title: 'Track Progress',
            description: 'Monitor your application status in real-time',
        },
    ];

    const stats = [
        { value: '500+', label: 'Companies' },
        { value: '10K+', label: 'Students' },
        { value: '95%', label: 'Placement Rate' },
        { value: '₹12L', label: 'Avg Package' },
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
                <div className="absolute inset-0 animated-gradient opacity-20" />

                {/* Floating Background Elements */}
                <motion.div
                    animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{ y: [0, 20, 0], opacity: [0.2, 0.5, 0.2] }}
                    transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                    className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary-500/20 rounded-full blur-3xl"
                />

                <div className="relative z-10 max-w-6xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, staggerChildren: 0.2 }}
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1, rotate: [0, 360] }}
                            transition={{ rotate: { duration: 20, repeat: Infinity, ease: 'linear' }, scale: { duration: 0.5 } }}
                            className="inline-block mb-6 relative"
                        >
                            <div className="absolute inset-0 bg-primary-500/30 blur-xl rounded-full" />
                            <Sparkles className="w-16 h-16 text-primary-400 mx-auto relative z-10" />
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="text-6xl md:text-8xl font-black mb-6 tracking-tight"
                        >
                            <span className="gradient-text drop-shadow-[0_0_15px_rgba(168,85,247,0.3)]">Your Dream Career</span>
                            <br />
                            <span className="text-white drop-shadow-md">Starts Here</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4, duration: 1 }}
                            className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto"
                        >
                            Connect with top companies, discover amazing opportunities, and kickstart your professional journey
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.6, type: 'spring' }}
                            className="flex flex-col sm:flex-row gap-4 justify-center"
                        >
                            <Link to="/register">
                                <Button size="xl" icon={ArrowRight} className="shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)]">
                                    Get Started Free
                                </Button>
                            </Link>
                            <Link to="/login">
                                <Button size="xl" variant="secondary" className="backdrop-blur-md bg-white/5 border-white/10">
                                    Sign In
                                </Button>
                            </Link>
                        </motion.div>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8, staggerChildren: 0.1 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 relative z-20"
                    >
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8 + (index * 0.1) }}
                                whileHover={{ scale: 1.05, translateY: -5 }}
                                className="glass p-6 rounded-xl border border-white/10 hover:border-primary-500/50 transition-colors shadow-lg hover:shadow-primary-500/20"
                            >
                                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2 drop-shadow-md">
                                    {stat.value}
                                </div>
                                <div className="text-gray-400 font-medium">{stat.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
                            Why Choose PlacementHub?
                        </h2>
                        <p className="text-xl text-gray-400">
                            Everything you need to land your dream job
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card hover gradient className="h-full">
                                    <div className="p-4 rounded-lg bg-gradient-to-br from-primary-600 to-secondary-600 w-fit mb-4">
                                        <feature.icon className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-3">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-400">{feature.description}</p>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <Card className="p-12 text-center relative overflow-hidden">
                        <div className="absolute inset-0 animated-gradient opacity-10" />
                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
                                Ready to Start Your Journey?
                            </h2>
                            <p className="text-xl text-gray-300 mb-8">
                                Join thousands of students and companies already using PlacementHub
                            </p>
                            <Link to="/register">
                                <Button size="xl" icon={ArrowRight}>
                                    Create Free Account
                                </Button>
                            </Link>
                        </div>
                    </Card>
                </div>
            </section>
        </div>
    );
};

export default Landing;
