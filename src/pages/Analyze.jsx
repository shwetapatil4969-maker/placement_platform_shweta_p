import React, { useState } from 'react';
import { analyzeJD } from '../utils/analyzer';
import { saveAnalysis } from '../utils/storage';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { ArrowRight, Loader2 } from 'lucide-react';

const Analyze = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        company: '',
        role: '',
        jdText: ''
    });

    const handleAnalyze = async () => {
        if (!formData.company || !formData.role || !formData.jdText) return;

        setLoading(true);

        // Simulate processing delay for "real" feel
        setTimeout(() => {
            const result = analyzeJD(formData.jdText, formData.company, formData.role);
            saveAnalysis(result);
            setLoading(false);
            navigate(`/results/${result.id}`);
        }, 1500);
    };

    return (
        <Card className="border-[var(--color-primary)]/20 shadow-lg">
            <CardHeader>
                <CardTitle className="font-serif text-2xl">New Analysis</CardTitle>
                <p className="text-gray-500">Paste a Job Description to generate a tailored preparation plan.</p>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Company Name <span className="text-gray-400 font-normal">(Optional)</span></label>
                        <Input
                            placeholder="e.g. Google, Amazon"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Role <span className="text-gray-400 font-normal">(Optional)</span></label>
                        <Input
                            placeholder="e.g. SDE-1, Frontend Engineer"
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Job Description <span className="text-red-500">*</span></label>
                    <textarea
                        className="w-full min-h-[150px] p-3 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 text-sm font-sans"
                        placeholder="Paste the full JD text here..."
                        value={formData.jdText}
                        onChange={(e) => setFormData({ ...formData, jdText: e.target.value })}
                    />
                    <div className="flex justify-between items-center text-xs">
                        {formData.jdText.length > 0 && formData.jdText.length < 200 ? (
                            <span className="text-amber-600 font-medium animate-pulse">
                                This JD is too short to analyze deeply. Paste full JD for better output.
                            </span>
                        ) : <span></span>}
                        <span className={formData.jdText.length < 200 ? "text-amber-600" : "text-gray-400"}>
                            {formData.jdText.length} characters
                        </span>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="bg-gray-50/50 flex justify-end">
                <Button
                    onClick={handleAnalyze}
                    disabled={loading || formData.jdText.length < 200}
                    className="bg-[var(--color-primary)] hover:opacity-90 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? (
                        <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Analyzing...</>
                    ) : (
                        <>Generate Plan <ArrowRight className="w-4 h-4 ml-2" /></>
                    )}
                </Button>
            </CardFooter>
        </Card>
    );
};

export default Analyze;
