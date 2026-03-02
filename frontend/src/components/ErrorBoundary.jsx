import { Component } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCcw, Home } from 'lucide-react';
import Button from './ui/Button';

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error('ErrorBoundary caught an error:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass max-w-lg w-full p-8 text-center rounded-2xl relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-orange-500"></div>

                        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <AlertTriangle className="w-8 h-8 text-red-400" />
                        </div>

                        <h2 className="text-2xl font-bold text-white mb-2">Something went wrong</h2>
                        <p className="text-gray-400 mb-8 max-w-sm mx-auto">
                            We apologize for the inconvenience. An unexpected error has occurred in the application.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button
                                variant="secondary"
                                icon={RefreshCcw}
                                onClick={() => window.location.reload()}
                            >
                                Try Again
                            </Button>
                            <Button
                                variant="ghost"
                                icon={Home}
                                onClick={() => window.location.href = '/'}
                            >
                                Return Home
                            </Button>
                        </div>

                        {import.meta.env.MODE === 'development' && this.state.error && (
                            <div className="mt-8 text-left bg-black/40 p-4 rounded-lg overflow-x-auto">
                                <p className="text-red-400 font-mono text-xs mb-2">{this.state.error.toString()}</p>
                                <pre className="text-gray-500 font-mono text-[10px]">
                                    {this.state.error.stack}
                                </pre>
                            </div>
                        )}
                    </motion.div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
