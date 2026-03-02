// import { motion } from 'framer-motion';
import { Calendar, CheckCircle, Clock, XCircle } from 'lucide-react';
import Card from '../ui/Card';

const getStatusColor = (status) => {
    switch (status) {
        case 'SELECTED':
            return 'text-green-400 bg-green-500/20 border-green-500/20';
        case 'REJECTED':
            return 'text-red-400 bg-red-500/20 border-red-500/20';
        case 'PENDING':
        default:
            return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/20';
    }
};

const getStatusIcon = (status) => {
    switch (status) {
        case 'SELECTED':
            return CheckCircle;
        case 'REJECTED':
            return XCircle;
        case 'PENDING':
        default:
            return Clock;
    }
};

const StatusIconDisplay = ({ status }) => {
    const Icon = getStatusIcon(status);
    // eslint-disable-next-line react-hooks/static-components
    return <Icon className="w-4 h-4" />;
};

const ApplicationCard = ({ application }) => {
    return (
        <Card hover className="flex items-center justify-between p-4">
            <div>
                <h4 className="font-semibold text-white">{application.jobTitle}</h4>
                <p className="text-sm text-gray-400">{application.companyName}</p>
                <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                    <Calendar className="w-3 h-3" />
                    <span>Applied on {new Date(application.applicationDate).toLocaleDateString()}</span>
                </div>
            </div>

            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${getStatusColor(application.status)}`}>
                <StatusIconDisplay status={application.status} />
                <span className="text-xs font-medium">{application.status}</span>
            </div>
        </Card>
    );
};

export default ApplicationCard;
