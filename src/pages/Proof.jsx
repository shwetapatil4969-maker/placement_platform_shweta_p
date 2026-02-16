import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CheckCircle2, Circle, Rocket, Link as LinkIcon, Copy, ExternalLink, AlertTriangle, Lock } from 'lucide-react';

const BUILD_STEPS = [
    { id: 1, label: "Project Initialization", desc: "Setup React, Tailwind, and Router" },
    { id: 2, label: "Core Analysis Engine", desc: "Regex-based skill extraction logic" },
    { id: 3, label: "User Input Interface", desc: "Job Description analysis form" },
    { id: 4, label: "Results Visualization", desc: "Dashboards, Charts, and Plans" },
    { id: 5, label: "Data Persistence", desc: "LocalStorage history management" },
    { id: 6, label: "Premium UI/UX", desc: "Animations, Glassmorphism, Responsive" },
    { id: 7, label: "Reliability Hardening", desc: "Validation, Edge Cases, Safety" },
    { id: 8, label: "Final Verification", desc: "10-point Checklist passed" }
];

const Proof = () => {
    const [steps, setSteps] = useState({});
    const [checklistData, setChecklistData] = useState({});
    const [artifacts, setArtifacts] = useState({
        lovable: '',
        github: '',
        deployed: ''
    });
    const [isShipped, setIsShipped] = useState(false);

    useEffect(() => {
        // Load Steps
        const savedSteps = localStorage.getItem('prp_build_steps');
        if (savedSteps) setSteps(JSON.parse(savedSteps));

        // Load Artifacts
        const savedArtifacts = localStorage.getItem('prp_final_submission');
        if (savedArtifacts) setArtifacts(JSON.parse(savedArtifacts));

        // Load Checklist Status (Read-only source of truth)
        const savedChecklist = localStorage.getItem('PRP_TEST_CHECKLIST');
        if (savedChecklist) {
            try {
                setChecklistData(JSON.parse(savedChecklist));
            } catch (e) {
                console.error("Failed to parse checklist", e);
            }
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('prp_build_steps', JSON.stringify(steps));
        localStorage.setItem('prp_final_submission', JSON.stringify(artifacts));
        checkShippedStatus();
    }, [steps, artifacts, checklistData]);

    const toggleStep = (id) => {
        setSteps(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const handleArtifactChange = (key, value) => {
        setArtifacts(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const checkShippedStatus = () => {
        const allStepsComplete = BUILD_STEPS.every(step => steps[step.id]);
        const allChecklistPassed = Object.values(checklistData).filter(Boolean).length === 10;
        const allArtifactsProvided = artifacts.lovable && artifacts.github && artifacts.deployed;

        // URL Validation - Relaxed to allow localhost and simple checks
        const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$|^http:\/\/localhost:\d+/;
        const isUrl = (str) => str && (str.includes('http') || str.includes('localhost') || str.includes('.com') || str.includes('.app'));

        // Use simple check if regex fails, to be less blocking
        const validUrls = isUrl(artifacts.lovable) &&
            isUrl(artifacts.github) &&
            isUrl(artifacts.deployed);

        setIsShipped(allStepsComplete && allChecklistPassed && allArtifactsProvided && validUrls);
    };

    const generateSubmissionText = () => {
        return `------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${artifacts.lovable}
GitHub Repository: ${artifacts.github}
Live Deployment: ${artifacts.deployed}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------`;
    };

    const copyFinalSubmission = () => {
        navigator.clipboard.writeText(generateSubmissionText());
        alert("Final submission copied to clipboard!");
    };

    const passedChecklistCount = Object.values(checklistData).filter(Boolean).length;

    return (
        <div className="max-w-5xl mx-auto p-8 space-y-12 animate-in fade-in duration-500 pb-20">

            {/* Header Section */}
            <div className="text-center space-y-4">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-700 ${isShipped ? 'bg-green-100 scale-110' : 'bg-gray-100'}`}>
                    {isShipped ? <Rocket className="w-10 h-10 text-green-600 animate-bounce" /> : <Lock className="w-8 h-8 text-gray-400" />}
                </div>
                <h1 className="text-4xl font-bold text-gray-900 font-serif">
                    {isShipped ? "Shipped Product" : "Work In Progress"}
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    {isShipped
                        ? "You built a real product. Not a tutorial. Not a clone. A structured tool that solves a real problem. This is your proof of work."
                        : "Complete the build track, verify your system, and add your artifacts to ship."
                    }
                </p>
                {isShipped && (
                    <div className="inline-flex items-center gap-2 px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold uppercase tracking-wider">
                        <CheckCircle2 className="w-4 h-4" /> Status: Shipped
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column: Build Track */}
                <Card className="h-fit">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-[var(--color-primary)]" /> Build Track
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {BUILD_STEPS.map((step) => (
                            <div key={step.id}
                                onClick={() => toggleStep(step.id)}
                                className={`flex items-start gap-4 p-4 rounded-lg border transition-all cursor-pointer ${steps[step.id] ? 'bg-green-50 border-green-200' : 'bg-white border-gray-100 hover:border-gray-200'}`}
                            >
                                <div className={`mt-1 w-5 h-5 rounded-full border flex items-center justify-center ${steps[step.id] ? 'bg-green-500 border-green-500' : 'border-gray-300'}`}>
                                    {steps[step.id] && <CheckCircle2 className="w-3 h-3 text-white" />}
                                </div>
                                <div>
                                    <h4 className={`font-medium ${steps[step.id] ? 'text-green-900' : 'text-gray-900'}`}>{step.label}</h4>
                                    <p className="text-sm text-gray-500">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Right Column: Artifacts & Validation */}
                <div className="space-y-8">

                    {/* Artifact Inputs */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <LinkIcon className="w-5 h-5 text-[var(--color-primary)]" /> Submission Artifacts
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Lovable Project Link <span className="text-red-500">*</span></label>
                                <div className="flex gap-2">
                                    <input
                                        type="url"
                                        placeholder="https://lovable.dev/..."
                                        value={artifacts.lovable}
                                        onChange={(e) => handleArtifactChange('lovable', e.target.value)}
                                        className="flex-1 p-2 border rounded text-sm"
                                    />
                                    {artifacts.lovable && <a href={artifacts.lovable} target="_blank" rel="noreferrer" className="p-2 bg-gray-100 rounded hover:bg-gray-200"><ExternalLink className="w-4 h-4" /></a>}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">GitHub Repository <span className="text-red-500">*</span></label>
                                <div className="flex gap-2">
                                    <input
                                        type="url"
                                        placeholder="https://github.com/..."
                                        value={artifacts.github}
                                        onChange={(e) => handleArtifactChange('github', e.target.value)}
                                        className="flex-1 p-2 border rounded text-sm"
                                    />
                                    {artifacts.github && <a href={artifacts.github} target="_blank" rel="noreferrer" className="p-2 bg-gray-100 rounded hover:bg-gray-200"><ExternalLink className="w-4 h-4" /></a>}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Deployed URL <span className="text-red-500">*</span></label>
                                <div className="flex gap-2">
                                    <input
                                        type="url"
                                        placeholder="https://..."
                                        value={artifacts.deployed}
                                        onChange={(e) => handleArtifactChange('deployed', e.target.value)}
                                        className="flex-1 p-2 border rounded text-sm"
                                    />
                                    {artifacts.deployed && <a href={artifacts.deployed} target="_blank" rel="noreferrer" className="p-2 bg-gray-100 rounded hover:bg-gray-200"><ExternalLink className="w-4 h-4" /></a>}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Pre-flight Checks */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <AlertTriangle className="w-5 h-5 text-amber-500" /> Pre-flight Status
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-600">Verification Checklist</span>
                                <span className={passedChecklistCount === 10 ? "text-green-600 font-bold" : "text-amber-600 font-bold"}>
                                    {passedChecklistCount} / 10 Passed
                                </span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-600">Build Steps</span>
                                <span className={Object.values(steps).filter(Boolean).length === 8 ? "text-green-600 font-bold" : "text-amber-600 font-bold"}>
                                    {Object.values(steps).filter(Boolean).length} / 8 Completed
                                </span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-600">Artifact Links</span>
                                <span className={(artifacts.lovable && artifacts.github && artifacts.deployed) ? "text-green-600 font-bold" : "text-amber-600 font-bold"}>
                                    {(artifacts.lovable && artifacts.github && artifacts.deployed) ? "Ready" : "Missing"}
                                </span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Final Action */}
                    {isShipped ? (
                        <Button
                            onClick={copyFinalSubmission}
                            className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg shadow-xl shadow-green-200"
                        >
                            <Copy className="w-5 h-5 mr-3" /> Copy Final Submission
                        </Button>
                    ) : (
                        <Button disabled className="w-full bg-gray-100 text-gray-400 py-6 text-lg border border-gray-200 cursor-not-allowed">
                            <Lock className="w-5 h-5 mr-3" /> Copy Final Submission (Locked)
                        </Button>
                    )}

                </div>
            </div>
        </div>
    );
};

export default Proof;
