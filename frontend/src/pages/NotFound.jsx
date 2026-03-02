import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                <div className="relative">
                    <h1 className="text-9xl font-extrabold text-white/5 tracking-tighter">404</h1>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-4xl font-bold gradient-text">Page Not Found</span>
                    </div>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="mt-8 max-w-md"
            >
                <p className="text-gray-400 mb-8">
                    Oops! The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button
                        variant="ghost"
                        icon={ArrowLeft}
                        onClick={() => navigate(-1)}
                        className="w-full sm:w-auto"
                    >
                        Go Back
                    </Button>
                    <Button
                        variant="primary"
                        icon={Home}
                        onClick={() => navigate('/')}
                        className="w-full sm:w-auto"
                    >
                        Back to Home
                    </Button>
                </div>
            </motion.div>
        </div>
    );
};

export default NotFound;
