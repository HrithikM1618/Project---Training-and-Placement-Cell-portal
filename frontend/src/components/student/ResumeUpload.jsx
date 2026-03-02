import React, { useState } from 'react';
import axios from '../../lib/axios';
import Button from '../ui/Button';
import { Upload, FileText, Loader } from 'lucide-react';
import toast from 'react-hot-toast';

const ResumeUpload = ({ onResumeParsed }) => {
    const [isUploading, setIsUploading] = useState(false);

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.type !== 'application/pdf') {
            toast.error('Please upload a PDF file');
            return;
        }

        const formData = new FormData();
        formData.append('file', file);

        setIsUploading(true);
        try {
            const response = await axios.post('/resume/parse', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            toast.success('Resume parsed successfully!');
            onResumeParsed(response.data);
        } catch (error) {
            console.error('Resume parsing failed:', error);
            toast.error('Failed to parse resume');
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="mb-6">
            <label className="block text-sm font-medium text-gray-400 mb-2">
                Auto-fill from Resume
            </label>
            <div className="flex items-center gap-4">
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById('resume-upload').click()}
                    disabled={isUploading}
                    icon={isUploading ? Loader : Upload}
                >
                    {isUploading ? 'Parsing...' : 'Upload Resume (PDF)'}
                </Button>
                <input
                    id="resume-upload"
                    type="file"
                    accept=".pdf"
                    className="hidden"
                    onChange={handleFileUpload}
                />
                <span className="text-xs text-gray-500">
                    Upload your resume to auto-fill details like Name, Email, and Skills.
                </span>
            </div>
        </div>
    );
};

export default ResumeUpload;
