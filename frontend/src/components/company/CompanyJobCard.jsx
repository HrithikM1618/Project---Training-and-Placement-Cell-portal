import { Power, MapPin, Calendar, DollarSign, Users, Trash2, Pencil } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';

const CompanyJobCard = ({ job, onViewApplications, onDelete, onToggleStatus, onEdit }) => {
    return (
        <Card hover className="h-full flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-bl-3xl">
                <Users className="w-16 h-16" />
            </div>
            <div className="flex items-start justify-between mb-4 relative z-10">
                <div>
                    <h3 className="font-bold text-lg text-white">{job.title}</h3>
                    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium mt-1 ${job.status === 'OPEN' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                        }`}>
                        {job.status}
                    </span>
                </div>
            </div>

            <div className="space-y-3 mb-6 flex-1 relative z-10">
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <DollarSign className="w-4 h-4" />
                    <span>{job.salary ? `₹${job.salary.toLocaleString()}` : 'Not specified'}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>Deadline: {new Date(job.deadline).toLocaleDateString()}</span>
                </div>
            </div>

            <div className="mt-auto flex gap-2 relative z-10 flex-wrap">
                <Button
                    className="flex-1"
                    variant="primary"
                    size="sm"
                    onClick={() => onViewApplications(job.id)}
                    icon={Users}
                >
                    Applications
                </Button>
                {onEdit && (
                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => onEdit(job.id)}
                        icon={Pencil}
                        title="Edit job"
                    />
                )}
                {onToggleStatus && (
                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => onToggleStatus(job)}
                        icon={Power}
                        title={job.status === 'OPEN' ? 'Close job' : 'Reopen job'}
                    />
                )}
                <Button
                    variant="danger"
                    size="sm"
                    onClick={() => onDelete(job.id)}
                    icon={Trash2}
                />
            </div>
        </Card>
    );
};

export default CompanyJobCard;

