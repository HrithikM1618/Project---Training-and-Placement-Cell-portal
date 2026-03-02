import { useState } from 'react';
import { useExperiences } from '../../hooks/useExperiences';
import { motion } from 'framer-motion';
import { Search, Loader2, BookOpen, Building2, UserCircle2, Calendar } from 'lucide-react';
import Card from '../../components/ui/Card';
import { format } from 'date-fns';

const ExperienceFeed = () => {
    const { data: experiences, isLoading } = useExperiences();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredExperiences = experiences?.filter(exp =>
        (exp.company?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
        (exp.role?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
        (exp.tags?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-10 h-10 animate-spin text-primary-400" />
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Interview Experiences</h1>
                <p className="text-gray-400">Learn from alumni who have cracked the interviews you are preparing for.</p>
            </motion.div>

            <div className="mb-8 max-w-2xl">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by company, role, or tags (e.g., 'Amazon', 'SDE', 'System Design')..."
                        className="input-field pl-10 h-12 text-lg"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {filteredExperiences?.length === 0 ? (
                    <div className="text-center py-12 bg-gray-900/50 rounded-xl border border-gray-800">
                        <BookOpen className="w-12 h-12 text-gray-500 mx-auto transform -translate-y-2" />
                        <h3 className="text-xl font-medium text-white mb-2">No Experiences Found</h3>
                        <p className="text-gray-400">Try adjusting your search terms or check back later.</p>
                    </div>
                ) : (
                    filteredExperiences?.map((post, index) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="p-6 md:p-8 hover:shadow-xl hover:shadow-primary-500/10 transition-shadow">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                                    <div>
                                        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                                            {post.role} <span className="text-gray-500 font-normal">at</span> <span className="text-primary-400">{post.company}</span>
                                        </h2>
                                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                                            <div className="flex items-center gap-1">
                                                <UserCircle2 className="w-4 h-4" />
                                                <span>{post.authorName} ({post.authorRole})</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Calendar className="w-4 h-4" />
                                                <span>{format(new Date(post.createdAt), 'MMM d, yyyy')}</span>
                                            </div>
                                        </div>
                                    </div>
                                    {post.tags && (
                                        <div className="flex flex-wrap gap-2">
                                            {post.tags.split(',').map(tag => (
                                                <span key={tag} className="px-3 py-1 bg-secondary-500/20 text-secondary-300 text-xs font-medium rounded-full border border-secondary-500/30">
                                                    {tag.trim()}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div className="prose prose-invert max-w-none">
                                    {post.content.split('\n').map((paragraph, i) => (
                                        <p key={i} className="text-gray-300 leading-relaxed mb-4">{paragraph}</p>
                                    ))}
                                </div>
                            </Card>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ExperienceFeed;
