import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getAnalysis, updateAnalysis } from '../utils/storage';
import { generateCompanyIntel } from '../utils/analyzer';
import { ArrowLeft, CheckCircle2, Calendar, Target, HelpCircle, Award, Copy, Download, ThumbsUp, ThumbsDown, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const Results = () => {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [liveScore, setLiveScore] = useState(0);

    useEffect(() => {
        if (id) {
            const result = getAnalysis(id);
            if (result) {
                // HARDENING: Standardize old data to new schema on the fly
                let dirty = false;

                if (!result.skillConfidenceMap) {
                    result.skillConfidenceMap = {};
                    // Handle both old 'extractedSkills' (object) and new (strict object)
                    const skillsToMap = Array.isArray(result.extractedSkills) ? result.extractedSkills : Object.values(result.extractedSkills).flat();
                    skillsToMap.forEach(skill => {
                        result.skillConfidenceMap[skill] = 'practice';
                    });
                    dirty = true;
                }

                if (!result.companyIntel) {
                    result.companyIntel = generateCompanyIntel(result.company || '', result.extractedSkills || {});
                    dirty = true;
                }

                // Patch plan7Days if missing (migration from 'plan')
                if (!result.plan7Days && result.plan) {
                    result.plan7Days = result.plan;
                    dirty = true;
                }

                // Patch roundMapping if missing
                if (!result.roundMapping && result.companyIntel?.rounds) {
                    result.roundMapping = result.companyIntel.rounds.map(r => ({
                        roundTitle: r.name,
                        focusAreas: [r.type, r.desc],
                        whyItMatters: r.why
                    }));
                    dirty = true;
                }

                // Patch checklist if missing or old format
                if (!Array.isArray(result.checklist)) {
                    if (result.checklist && !Array.isArray(result.checklist) && typeof result.checklist === 'object') {
                        result.checklist = Object.entries(result.checklist).map(([k, v]) => ({
                            roundTitle: k,
                            items: v
                        }));
                        dirty = true;
                    }
                }

                // Score Stability
                if (result.baseScore === undefined) {
                    result.baseScore = result.readinessScore || 35;
                    dirty = true;
                }
                if (result.finalScore === undefined) {
                    result.finalScore = result.readinessScore || 35;
                    dirty = true;
                }

                if (dirty) {
                    updateAnalysis(result);
                }

                setData(result);
                // Initialize live score from stored finalScore
                setLiveScore(result.finalScore);
            }
        }
    }, [id]);

    const calculateLiveScore = (currentData) => {
        let score = currentData.baseScore || currentData.readinessScore || 35;

        // Adjust based on confidence
        Object.values(currentData.skillConfidenceMap).forEach(status => {
            if (status === 'know') score += 2;
        });

        // Bounds
        if (score > 100) score = 100;
        if (score < 0) score = 0;

        return score;
    };

    const handleSkillToggle = (skill, currentStatus) => {
        const newStatus = currentStatus === 'know' ? 'practice' : 'know';
        const updatedData = {
            ...data,
            skillConfidenceMap: {
                ...data.skillConfidenceMap,
                [skill]: newStatus
            },
            updatedAt: new Date().toISOString()
        };

        const newScore = calculateLiveScore(updatedData);
        updatedData.finalScore = newScore;

        setData(updatedData);
        setLiveScore(newScore);
        updateAnalysis(updatedData);
    };

    const copyToClipboard = (text, label) => {
        navigator.clipboard.writeText(text);
        // Could add toast here
        alert(`${label} copied to clipboard!`);
    };

    const generateDownloadText = () => {
        if (!data) return '';
        const lines = [];
        lines.push(`ANALYSIS FOR: ${data.role} @ ${data.company}`);
        lines.push(`READINESS SCORE: ${liveScore}/100`);
        lines.push('\n--- SKILLS ---');
        // Handle strictly structured extractedSkills
        Object.entries(data.extractedSkills).forEach(([cat, skills]) => {
            if (Array.isArray(skills) && skills.length > 0) {
                lines.push(`${cat.toUpperCase()}: ${skills.join(', ')}`);
            }
        });
        lines.push('\n--- CHECKLIST ---');
        data.checklist.forEach(round => {
            lines.push(`${round.roundTitle}:\n${round.items.map(i => `  - ${i}`).join('\n')}`);
        });
        lines.push('\n--- 7-DAY PLAN ---');
        data.plan7Days.forEach(day => {
            lines.push(`${day.day} (${day.focus}):\n${day.tasks.map(t => `  - ${t}`).join('\n')}`);
        });
        lines.push('\n--- QUESTIONS ---');
        data.questions.forEach((q, i) => lines.push(`${i + 1}. ${q}`));
        return lines.join('\n');
    };

    const handleDownload = () => {
        const text = generateDownloadText();
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Plan_for_${data.company}_${data.role}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    if (!data) return <div className="p-8 text-center">Loading or Analysis Not Found...</div>;

    const weakSkills = Object.entries(data.skillConfidenceMap)
        .filter(([_, status]) => status === 'practice')
        .map(([skill]) => skill)
        .slice(0, 3);

    const getAllSkills = () => {
        return Object.entries(data.extractedSkills).filter(([_, skills]) => Array.isArray(skills) && skills.length > 0);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <Link to="/dashboard" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-2">
                        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                    </Link>
                    <h1 className="text-3xl font-bold text-gray-900 font-serif">{data.role || 'Role'} @ {data.company || 'Company'}</h1>
                    <p className="text-sm text-gray-500">Generated on {new Date(data.createdAt).toLocaleDateString()}</p>
                </div>

                <div className="flex gap-2">
                    <Button variant="outline" onClick={handleDownload} className="flex items-center gap-2">
                        <Download className="w-4 h-4" /> Export All
                    </Button>
                </div>
            </div>

            {/* Score & Skills */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                <div className="md:col-span-2 space-y-4">
                    <h3 className="font-semibold text-gray-900">Key Skills Extracted (Interactive)</h3>
                    <p className="text-sm text-gray-500">Click to toggle: <span className="text-green-600 font-medium">I know this</span> vs <span className="text-[var(--color-primary)] font-medium">Need practice</span></p>
                    <div className="flex flex-wrap gap-3">
                        {getAllSkills().map(([category, skills]) => (
                            <React.Fragment key={category}>
                                {skills.map(skill => {
                                    const status = data.skillConfidenceMap[skill] || 'practice';
                                    return (
                                        <button
                                            key={skill}
                                            onClick={() => handleSkillToggle(skill, status)}
                                            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center gap-2 ${status === 'know'
                                                ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                                                : 'bg-indigo-50 text-[var(--color-primary)] border-indigo-100 hover:bg-indigo-100'
                                                }`}
                                        >
                                            {status === 'know' ? <ThumbsUp className="w-3 h-3" /> : <ThumbsDown className="w-3 h-3" />}
                                            {skill}
                                        </button>
                                    );
                                })}
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="text-sm text-gray-500 uppercase tracking-wide font-semibold mb-2">Live Readiness Score</span>
                    <div className="relative flex items-center justify-center">
                        <svg className="w-32 h-32 transform -rotate-90">
                            <circle cx="64" cy="64" r="56" className="text-gray-200" strokeWidth="8" stroke="currentColor" fill="transparent" />
                            <circle cx="64" cy="64" r="56" className="text-[var(--color-primary)] transition-all duration-500" strokeWidth="8" strokeDasharray={2 * Math.PI * 56} strokeDashoffset={2 * Math.PI * 56 * (1 - liveScore / 100)} strokeLinecap="round" stroke="currentColor" fill="transparent" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-4xl font-bold text-gray-900">{Math.round(liveScore)}</span>
                        </div>
                    </div>
                    <p className="text-xs text-center text-gray-400 mt-2">Update skills to change score</p>
                </div>
            </div>

            {/* Left Column: Company Intel & Rounds */}
            <div className="lg:col-span-2 space-y-8">

                {/* Company Intel Card */}
                {data.companyIntel && (
                    <Card className="bg-gradient-to-r from-gray-900 to-gray-800 text-white border-none shadow-xl">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-white">
                                <Target className="w-5 h-5 text-indigo-400" /> Company Intelligence
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold mb-1">Company Type</p>
                                <p className="text-lg font-medium">{data.companyIntel.size}</p>
                                <p className="text-sm text-gray-400">{data.companyIntel.industry}</p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold mb-1">Hiring Focus</p>
                                <p className="text-sm text-gray-300 leading-relaxed">
                                    {data.companyIntel.focus}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Round Mapping Timeline */}
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-[var(--color-primary)]" /> Interview Rounds Mapping
                        </CardTitle>
                        <p className="text-xs text-gray-500 mt-1">Based on {data.companyIntel?.size || 'generic'} hiring patterns</p>
                    </CardHeader>
                    <CardContent>
                        <div className="relative border-l-2 border-indigo-100 ml-3 space-y-8 py-4">
                            {(data.roundMapping || []).map((round, i) => (
                                <div key={i} className="relative pl-8">
                                    <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white border-4 border-[var(--color-primary)]"></span>
                                    <h4 className="text-md font-bold text-gray-900">{round.roundTitle}</h4>
                                    <p className="text-sm text-[var(--color-primary)] font-medium mb-1">{round.focusAreas[0]}</p>
                                    <p className="text-sm text-gray-600 mb-2">{round.focusAreas[1]}</p>
                                    <div className="bg-gray-50 p-2 rounded text-xs text-gray-500 italic border border-gray-100">
                                        <span className="font-semibold text-gray-600">Why this matters:</span> {round.whyItMatters}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Original Checklist (kept for reference or backward compat, but users asked for mapping. 
               The prompt says "Generate dynamic round mapping" based on company size. 
               The original "Checklist" was generic. 
               I will keep the Interviews Questions as requested but maybe replace generic round list with this new detailed one? 
               User asked to "Add Company Intel block" and "Round Mapping Engine".
               I will keep dynamic questions below.
           */}

                {/* Interview Questions */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="flex items-center gap-2">
                            <HelpCircle className="w-5 h-5 text-[var(--color-primary)]" /> Likely Interview Questions
                        </CardTitle>
                        <Button variant="ghost" size="sm" onClick={() => copyToClipboard(data.questions.join('\n'), 'Questions')}>
                            <Copy className="w-4 h-4 text-gray-400" />
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-4">
                            {data.questions.map((q, i) => (
                                <li key={i} className="flex gap-4 p-4 rounded-lg bg-gray-50 border border-gray-100">
                                    <span className="font-bold text-[var(--color-primary)]/50">Q{i + 1}.</span>
                                    <p className="text-gray-800 font-medium">{q}</p>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>

                <p className="text-center text-xs text-gray-400 italic">
                    * Demo Mode: Company intel generated heuristically.
                </p>
            </div>

            {/* Right Column: 7-Day Plan & Action Box */}
            <div className="space-y-8">
                <Card className="h-fit border-[var(--color-primary)]/20 shadow-lg shadow-indigo-100/50">
                    <CardHeader className="bg-[var(--color-primary)] text-white rounded-t-xl flex flex-row items-center justify-between">
                        <CardTitle className="flex items-center gap-2 text-white">
                            <Calendar className="w-5 h-5" /> 7-Day Action Plan
                        </CardTitle>
                        <button onClick={() => copyToClipboard(data.plan7Days.map(d => `${d.day}: ${d.focus}`).join('\n'), 'Plan')} className="text-white/80 hover:text-white">
                            <Copy className="w-4 h-4" />
                        </button>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="divide-y divide-gray-100">
                            {data.plan7Days.map((day, i) => (
                                <div key={i} className="p-6 hover:bg-gray-50 transition-colors">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="font-bold text-[var(--color-primary)] text-sm uppercase tracking-wider">{day.day}</span>
                                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{day.focus}</span>
                                    </div>
                                    <ul className="mt-3 space-y-2">
                                        {day.tasks.map((task, j) => (
                                            <li key={j} className="text-sm text-gray-600 pl-3 border-l-2 border-gray-200">
                                                {task}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Action Next Box */}
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-white shadow-xl">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <Target className="w-5 h-5 text-green-400" /> Action Next
                    </h3>

                    {weakSkills.length > 0 && (
                        <div className="mb-6">
                            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-2">Focus Areas</p>
                            <div className="flex flex-wrap gap-2">
                                {weakSkills.map(skill => (
                                    <span key={skill} className="px-2 py-1 bg-white/10 rounded text-xs border border-white/20">{skill}</span>
                                ))}
                            </div>
                        </div>
                    )}

                    <p className="text-gray-300 text-sm mb-6">
                        Your path is clear. Start with <strong>Day 1: Basics & Core CS</strong>.
                    </p>

                    <button className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                        Start Day 1 Plan Now <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Results;
