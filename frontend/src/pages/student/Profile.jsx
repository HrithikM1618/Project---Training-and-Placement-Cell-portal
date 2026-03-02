import { useEffect } from 'react';
import { Save, User, FileText, BookOpen, Briefcase, GraduationCap, Loader2, Sparkles } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import Button from '../../components/ui/Button';
import ResumeUpload from '../../components/student/ResumeUpload';
import { useStudentProfile, useUpdateStudentProfile } from '../../hooks/useProfile';
import { useStudentEndorsements } from '../../hooks/useEndorsements';

const StudentProfile = () => {
    const { data: profile, isLoading } = useStudentProfile();
    const { data: endorsements } = useStudentEndorsements(profile?.id);
    const updateProfileMutation = useUpdateStudentProfile();
    const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm();

    useEffect(() => {
        if (profile) {
            setValue('resumeUrl', profile.resumeUrl);
            setValue('skills', profile.skills);
            setValue('education', profile.education);
            setValue('experience', profile.experience);
            setValue('cgpa', profile.cgpa);
        }
    }, [profile, setValue]);

    const onSubmit = async (data) => {
        updateProfileMutation.mutate(data);
    };

    const handleResumeParsed = (data) => {
        if (data.skills && data.skills.length > 0) {
            setValue('skills', data.skills.join(', '));
        }
        if (data.education) {
            setValue('education', data.education);
        }
        if (data.parsedText) {
            setValue('parsedResumeText', data.parsedText);
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <Loader2 className="w-12 h-12 animate-spin text-primary-500" />
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass rounded-2xl p-8"
            >
                <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 rounded-xl bg-primary-500/20 text-primary-400">
                        <User className="w-8 h-8" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-white">My Profile</h1>
                        <p className="text-gray-400">Update your professional details</p>
                    </div>
                </div>

                <ResumeUpload onResumeParsed={handleResumeParsed} />

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <input type="hidden" {...register('parsedResumeText')} />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Resume URL */}
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Resume URL
                            </label>
                            <div className="relative">
                                <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                <input
                                    type="url"
                                    {...register('resumeUrl', { required: 'Resume URL is required' })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                                    placeholder="https://drive.google.com/..."
                                />
                            </div>
                            {errors.resumeUrl && (
                                <p className="mt-1 text-sm text-red-500">{errors.resumeUrl.message}</p>
                            )}
                        </div>

                        {/* Skills */}
                        <div className="col-span-2">
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                                Skills (Comma separated)
                                <span className="text-xs text-primary-400 flex items-center gap-1 bg-primary-500/10 px-2 py-0.5 rounded-full">
                                    <Sparkles className="w-3 h-3" /> Auto-extracted
                                </span>
                            </label>
                            <div className="relative">
                                <BookOpen className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
                                <textarea
                                    {...register('skills', { required: 'Skills are required' })}
                                    rows={3}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                                    placeholder="Java, React, SQL, Spring Boot..."
                                />
                            </div>
                            {errors.skills && (
                                <p className="mt-1 text-sm text-red-500">{errors.skills.message}</p>
                            )}

                            {/* Display Endorsements */}
                            {endorsements && endorsements.length > 0 && (
                                <div className="mt-4 p-4 bg-gray-900/50 rounded-xl border border-gray-800">
                                    <h4 className="text-sm font-medium text-white mb-3 flex items-center gap-2">
                                        <Sparkles className="w-4 h-4 text-secondary-400" />
                                        Alumni Endorsements
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {endorsements.map((end) => (
                                            <div key={end.id} className="flex items-center gap-2 bg-secondary-500/10 border border-secondary-500/20 px-3 py-1.5 rounded-lg">
                                                <span className="text-sm font-medium text-secondary-300">{end.skillName}</span>
                                                <div className="w-px h-3 bg-secondary-500/30"></div>
                                                <span className="text-xs text-gray-400">by {end.endorserName}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Education */}
                        <div className="col-span-2 md:col-span-1">
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Education (Degree/University)
                            </label>
                            <div className="relative">
                                <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                <input
                                    type="text"
                                    {...register('education', { required: 'Education is required' })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                                    placeholder="B.Tech in CS, XYZ University"
                                />
                            </div>
                            {errors.education && (
                                <p className="mt-1 text-sm text-red-500">{errors.education.message}</p>
                            )}
                        </div>

                        {/* CGPA */}
                        <div className="col-span-2 md:col-span-1">
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                CGPA
                            </label>
                            <div className="relative">
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 flex items-center justify-center font-bold text-xs">A+</div>
                                <input
                                    type="number"
                                    step="0.01"
                                    {...register('cgpa', { required: 'CGPA is required', min: 0, max: 10 })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                                    placeholder="8.5"
                                />
                            </div>
                            {errors.cgpa && (
                                <p className="mt-1 text-sm text-red-500">{errors.cgpa.message}</p>
                            )}
                        </div>

                        {/* Experience */}
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Experience
                            </label>
                            <div className="relative">
                                <Briefcase className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
                                <textarea
                                    {...register('experience')}
                                    rows={3}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                                    placeholder="Internship at ABC Corp..."
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end pt-4">
                        <Button type="submit" isLoading={isSubmitting} icon={Save}>
                            Save Changes
                        </Button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default StudentProfile;
