import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, DollarSign, Building2, ExternalLink, CheckCircle, Zap } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';

// Compute a client-side match score from student skills vs job requirements
const computeMatch = (studentSkills, job) => {
    if (!studentSkills || !job) return null;
    const stopWords = new Set(['the', 'and', 'or', 'a', 'an', 'in', 'to', 'of', 'for', 'with', 'is', 'are', 'be', 'as', 'at', 'by']);
    const tokenize = (text) => {
        if (!text) return new Set();
        return new Set(
            text.toLowerCase().split(/[^a-z0-9+#.]+/)
                .filter(t => t.length >= 2 && !stopWords.has(t))
        );
    };
    const skillSet = tokenize(studentSkills);
    const reqSet = tokenize((job.requirements || '') + ' ' + (job.description || ''));
    if (skillSet.size === 0 || reqSet.size === 0) return null;
    const intersection = new Set([...skillSet].filter(s => reqSet.has(s)));
    const union = new Set([...skillSet, ...reqSet]);
    const score = Math.min(100, Math.round((intersection.size / union.size) * 300));
    return score;
};

const MatchBadge = ({ score }) => {
    if (score === null) return null;
    const config = score >= 70
        ? { label: `${score}% Match`, classes: 'bg-green-500/20 text-green-400 border-green-500/30' }
        : score >= 40
            ? { label: `${score}% Match`, classes: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' }
            : { label: `${score}% Match`, classes: 'bg-gray-500/20 text-gray-400 border-gray-500/30' };
    return (
        <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold border flex-shrink-0 ${config.classes}`}>
            <Zap className="w-2.5 h-2.5" />{config.label}
        </span>
    );
};

const JobCard = ({ job, onApply, studentSkills }) => {
    const navigate = useNavigate();
    const isDeadlinePast = job.deadline && new Date(job.deadline) < new Date();
    const matchScore = computeMatch(studentSkills, job);

    return (
        <Card hover className="h-full flex flex-col">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-white/5 border border-white/10 flex-shrink-0">
                        <Building2 className="w-6 h-6 text-primary-400" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg text-white leading-tight">{job.title}</h3>
                        <p className="text-gray-400 text-sm">{job.companyName}</p>
                    </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                    {job.applied && (
                        <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400 border border-green-500/20 flex-shrink-0">
                            <CheckCircle className="w-3 h-3" /> Applied
                        </span>
                    )}
                    <MatchBadge score={matchScore} />
                </div>
            </div>

            <div className="space-y-2.5 mb-4 flex-1">
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <MapPin className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{job.location || 'Location not specified'}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <DollarSign className="w-4 h-4 flex-shrink-0" />
                    <span>{job.salary ? `₹${Number(job.salary).toLocaleString()} p.a.` : 'Salary not disclosed'}</span>
                </div>
                {job.deadline && (
                    <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 flex-shrink-0 text-gray-400" />
                        <span className={isDeadlinePast ? 'text-red-400' : 'text-gray-400'}>
                            {isDeadlinePast ? 'Deadline passed' : `Deadline: ${new Date(job.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`}
                        </span>
                    </div>
                )}
                <p className="text-gray-400 text-sm line-clamp-2 mt-2">{job.description}</p>
            </div>

            <div className="mt-auto flex gap-2">
                <Button
                    className="flex-1"
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate(`/student/jobs/${job.id}`)}
                    icon={ExternalLink}
                >
                    View Details
                </Button>
                <Button
                    className="flex-1"
                    variant={job.applied || isDeadlinePast ? 'secondary' : 'primary'}
                    size="sm"
                    onClick={() => !job.applied && !isDeadlinePast && onApply(job.id)}
                    disabled={job.applied || isDeadlinePast || job.status === 'CLOSED'}
                    icon={job.applied ? CheckCircle : undefined}
                >
                    {job.applied ? 'Applied' : isDeadlinePast ? 'Expired' : 'Apply'}
                </Button>
            </div>
        </Card>
    );
};

export default JobCard;
