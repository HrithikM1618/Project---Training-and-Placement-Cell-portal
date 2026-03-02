import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Building2, ArrowRight, GraduationCap } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';
import { useRegister } from '../../hooks/useAuth';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'STUDENT',
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const registerMutation = useRegister();

    const roles = [
        { value: 'STUDENT', label: 'Student', icon: GraduationCap, description: 'Looking for placements' },
        { value: 'COMPANY', label: 'Admin', icon: Building2, description: 'Hiring candidates' },
    ];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear error when user starts typing
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        // Strip confirmPassword before sending to API
        const { confirmPassword: _omit, ...registerData } = formData;

        try {
            await registerMutation.mutateAsync(registerData);
            // Navigate based on role after successful registration
            if (formData.role === 'STUDENT') {
                navigate('/student/dashboard');
            } else if (formData.role === 'COMPANY') {
                navigate('/company/dashboard');
            }
        } catch {
            // Error is already handled by the onError callback in useRegister (toast shown)
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-2xl"
            >
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-bold gradient-text mb-2">
                        Create Your Account
                    </h1>
                    <p className="text-gray-400">
                        Join thousands of students and admins
                    </p>
                </div>

                <Card className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Role Selection */}
                        <div className="space-y-3">
                            <label className="block text-sm font-medium text-gray-300">
                                I am a...
                            </label>
                            <div className="grid grid-cols-2 gap-4">
                                {roles.map((role) => (
                                    <motion.div
                                        key={role.value}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <button
                                            type="button"
                                            onClick={() => setFormData({ ...formData, role: role.value })}
                                            className={`
                        w-full p-4 rounded-lg border-2 transition-all duration-300
                        ${formData.role === role.value
                                                    ? 'border-primary-500 bg-primary-500/10'
                                                    : 'border-white/10 hover:border-white/20'
                                                }
                      `}
                                        >
                                            <role.icon className={`w-8 h-8 mx-auto mb-2 ${formData.role === role.value ? 'text-primary-400' : 'text-gray-400'
                                                }`} />
                                            <div className="text-center">
                                                <div className="font-medium text-white">{role.label}</div>
                                                <div className="text-xs text-gray-400 mt-1">{role.description}</div>
                                            </div>
                                        </button>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Form Fields */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Full Name"
                                name="name"
                                type="text"
                                placeholder="John Doe"
                                icon={User}
                                value={formData.name}
                                onChange={handleChange}
                                error={errors.name}
                                required
                            />

                            <Input
                                label="Email"
                                name="email"
                                type="email"
                                placeholder="you@example.com"
                                icon={Mail}
                                value={formData.email}
                                onChange={handleChange}
                                error={errors.email}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Password"
                                name="password"
                                type="password"
                                placeholder="••••••••"
                                icon={Lock}
                                value={formData.password}
                                onChange={handleChange}
                                error={errors.password}
                                required
                            />

                            <Input
                                label="Confirm Password"
                                name="confirmPassword"
                                type="password"
                                placeholder="••••••••"
                                icon={Lock}
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                error={errors.confirmPassword}
                                required
                            />
                        </div>

                        <div className="flex items-start gap-2">
                            <input
                                type="checkbox"
                                required
                                className="mt-1 w-4 h-4 rounded border-white/20 bg-white/5 text-primary-600 focus:ring-primary-500"
                            />
                            <label className="text-sm text-gray-400">
                                I agree to the{' '}
                                <Link to="/terms" className="text-primary-400 hover:text-primary-300">
                                    Terms of Service
                                </Link>{' '}
                                and{' '}
                                <Link to="/privacy" className="text-primary-400 hover:text-primary-300">
                                    Privacy Policy
                                </Link>
                            </label>
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            size="lg"
                            loading={registerMutation.isPending}
                            icon={ArrowRight}
                        >
                            Create Account
                        </Button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-gray-400">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="text-primary-400 hover:text-primary-300 font-medium transition-colors"
                            >
                                Sign in
                            </Link>
                        </p>
                    </div>
                </Card>
            </motion.div>
        </div>
    );
};

export default Register;
