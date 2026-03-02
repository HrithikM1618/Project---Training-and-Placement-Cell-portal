import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FileText,
    Zap,
    Target,
    CheckCircle,
    AlertCircle,
    Layout,
    Copy,
    ArrowRight,
    Search,
    Sparkles,
    Loader2
} from 'lucide-react';
import { useResumeAts } from '../../hooks/useResumeAts';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import toast from 'react-hot-toast';

const ResumeOptimizer = () => {
    const [resumeText, setResumeText] = useState('');
    const [jobDescription, setJobDescription] = useState('');
    const resumeMutation = useResumeAts();

    const handleOptimize = (e) => {
        e.preventDefault();
        if (!resumeText || !jobDescription) {
            toast.error('Please paste both resume and job description');
            return;
        }
        resumeMutation.mutate({ resumeText, jobDescription });
    };

    const result = resumeMutation.data;

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-10 text-center"
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-medium mb-4">
                    <Sparkles className="w-3 h-3" />
                    <span>AI-Powered Optimization</span>
                </div>
                <h1 className="text-4xl font-bold text-white mb-4">Resume ATS Optimizer</h1>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Beat the Applicant Tracking Systems. Paste your resume and job description to get instant keyword suggestions and match scores.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Input Section */}
                <div className="space-y-6">
                    <div className="space-y-4">
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
                            <FileText className="w-4 h-4 text-primary-400" />
                            Your Resume (Plain Text)
                        </label>
                        <textarea
                            value={resumeText}
                            onChange={(e) => setResumeText(e.target.value)}
                            placeholder="Paste your current resume content here..."
                            className="w-full h-64 bg-gray-900/50 border border-white/10 rounded-xl p-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 transition-all resize-none custom-scrollbar"
                        />
                    </div>

                    <div className="space-y-4">
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
                            <Target className="w-4 h-4 text-secondary-400" />
                            Job Description
                        </label>
                        <textarea
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                            placeholder="Paste the job description you're applying for..."
                            className="w-full h-64 bg-gray-900/50 border border-white/10 rounded-xl p-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-secondary-500/50 transition-all resize-none custom-scrollbar"
                        />
                    </div>

                    <Button
                        onClick={handleOptimize}
                        className="w-full h-14 text-lg"
                        loading={resumeMutation.isPending}
                        icon={Zap}
                        disabled={!resumeText || !jobDescription}
                    >
                        Scan & Optimize
                    </Button>
                </div>

                {/* Results Section */}
                <div className="space-y-6">
                    <AnimatePresence mode="wait">
                        {!result && !resumeMutation.isPending ? (
                            <motion.div
                                key="placeholder"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="h-full min-h-[500px] flex flex-col items-center justify-center p-8 border-2 border-dashed border-white/5 rounded-2xl bg-white/[0.02]"
                            >
                                <div className="w-20 h-20 bg-gray-800/50 rounded-full flex items-center justify-center mb-6">
                                    <Search className="w-10 h-10 text-gray-600" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-400 mb-2">Ready to Analyze</h3>
                                <p className="text-gray-500 text-center text-sm max-w-xs">
                                    Once you paste your details and click scan, our AI will provide a detailed match analysis here.
                                </p>
                            </motion.div>
                        ) : resumeMutation.isPending ? (
                            <motion.div
                                key="loading"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="h-full min-h-[500px] flex flex-col items-center justify-center p-8 border-2 border-dashed border-primary-500/10 rounded-2xl bg-primary-500/[0.02]"
                            >
                                <Loader2 className="w-12 h-12 text-primary-500 animate-spin mb-6" />
                                <h3 className="text-xl font-bold text-white mb-2">Simulating Neural Scan...</h3>
                                <p className="text-gray-400 text-center text-sm max-w-xs">
                                    Our AI is cross-referencing keywords and calculating your potential ranking.
                                </p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="results"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="space-y-6"
                            >
                                {/* Score Card */}
                                <Card className="p-8 text-center relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-600 to-secondary-600" />
                                    <p className="text-sm font-medium text-gray-400 mb-2">Overall Match Score</p>
                                    <div className="inline-flex items-center justify-center w-32 h-32 rounded-full border-4 border-primary-500/20 mb-4 bg-primary-500/5">
                                        <span className="text-5xl font-black gradient-text">{result.matchScore}%</span>
                                    </div>
                                    <p className="text-lg font-bold text-white mb-1">
                                        {result.matchScore > 80 ? 'ATS Approved!' : result.matchScore > 50 ? 'Needs Optimization' : 'Poor Match'}
                                    </p>
                                    <p className="text-sm text-gray-400">{result.overallFeedback}</p>
                                </Card>

                                {/* Keywords Section */}
                                <Card className="p-6">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Layout className="w-5 h-5 text-secondary-400" />
                                        <h3 className="font-bold text-white">Missing Keywords</h3>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {result.missingKeywords.length > 0 ? (
                                            result.missingKeywords.map((kw, i) => (
                                                <span key={i} className="px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold flex items-center gap-2">
                                                    <AlertCircle className="w-3 h-3" />
                                                    {kw}
                                                </span>
                                            ))
                                        ) : (
                                            <div className="w-full p-4 rounded-lg bg-green-500/5 border border-green-500/10 flex items-center gap-3 text-green-400 text-sm">
                                                <CheckCircle className="w-5 h-5" />
                                                All critical technical keywords matched!
                                            </div>
                                        )}
                                    </div>
                                </Card>

                                {/* Suggestions Section */}
                                <Card className="p-6">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Sparkles className="w-5 h-5 text-primary-400" />
                                        <h3 className="font-bold text-white">Improvement Suggestions</h3>
                                    </div>
                                    <ul className="space-y-3">
                                        {result.improvementSuggestions.map((s, i) => (
                                            <li key={i} className="flex gap-3 text-sm text-gray-300 leading-relaxed">
                                                <ArrowRight className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                                                {s}
                                            </li>
                                        ))}
                                    </ul>
                                </Card>

                                <div className="flex gap-4">
                                    <Button variant="secondary" className="flex-1" icon={Copy} onClick={() => toast.success('Suggestions copied!')}>
                                        Copy Suggestions
                                    </Button>
                                    <Button className="flex-1" icon={Zap} onClick={() => window.location.reload()}>
                                        New Scan
                                    </Button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default ResumeOptimizer;
