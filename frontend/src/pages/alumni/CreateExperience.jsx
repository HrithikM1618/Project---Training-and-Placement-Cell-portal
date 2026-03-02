import { useState } from 'react';
import { useCreateExperience } from '../../hooks/useExperiences';
import { Send, Building2, Briefcase, Tags } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const CreateExperience = () => {
    const createExperienceMutation = useCreateExperience();

    const [form, setForm] = useState({
        company: '',
        role: '',
        content: '',
        tags: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        createExperienceMutation.mutate(form, {
            onSuccess: () => {
                setForm({ company: '', role: '', content: '', tags: '' });
            }
        });
    };

    return (
        <Card className="p-6 md:p-8">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">Share Your Interview Experience</h2>
                <p className="text-gray-400">Help students prepare by sharing your interview process, questions asked, and strategies that worked for you.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1 flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-primary-400" />
                            Company Name
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="e.g., Google, Amazon, Microsoft"
                            className="input-field"
                            value={form.company}
                            onChange={(e) => setForm({ ...form, company: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1 flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-primary-400" />
                            Role Offered
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="e.g., Software Development Engineer I"
                            className="input-field"
                            value={form.role}
                            onChange={(e) => setForm({ ...form, role: e.target.value })}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1 flex items-center gap-2">
                        <Tags className="w-4 h-4 text-primary-400" />
                        Tags (Comma Separated)
                    </label>
                    <input
                        type="text"
                        placeholder="e.g., System Design, DSA, Core Java, Spring Boot"
                        className="input-field"
                        value={form.tags}
                        onChange={(e) => setForm({ ...form, tags: e.target.value })}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                        Detailed Experience
                    </label>
                    <textarea
                        required
                        rows={8}
                        placeholder="Describe the rounds, questions asked, your preparation strategy, and any tips..."
                        className="input-field py-3 font-mono text-sm leading-relaxed"
                        value={form.content}
                        onChange={(e) => setForm({ ...form, content: e.target.value })}
                    />
                    <p className="text-xs text-gray-500 mt-2">Use blank lines to separate paragraphs.</p>
                </div>

                <div className="flex justify-end pt-4 border-t border-gray-800">
                    <Button
                        type="submit"
                        variant="primary"
                        icon={Send}
                        isLoading={createExperienceMutation.isPending}
                        className="w-full md:w-auto px-8"
                    >
                        Publish Experience
                    </Button>
                </div>
            </form>
        </Card>
    );
};

export default CreateExperience;
