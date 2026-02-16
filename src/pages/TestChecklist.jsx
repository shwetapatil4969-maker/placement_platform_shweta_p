import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CheckCircle2, AlertTriangle, Lock, RefreshCw, ClipboardCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const CHECKLIST_ITEMS = [
    { id: 1, label: "JD required validation works", hint: "Try analyzing without JD. Button should be disabled." },
    { id: 2, label: "Short JD warning shows for <200 chars", hint: "Paste a short text in JD field." },
    { id: 3, label: "Skills extraction groups correctly", hint: "Check Results page for categorized skills." },
    { id: 4, label: "Round mapping changes based on company + skills", hint: "Analyze 'Google' vs 'Startup' to see different rounds." },
    { id: 5, label: "Score calculation is deterministic", hint: "Same JD should produce same Base Score." },
    { id: 6, label: "Skill toggles update score live", hint: "Toggle 'I know this' on Results page." },
    { id: 7, label: "Changes persist after refresh", hint: "Refresh Results page after toggling skills." },
    { id: 8, label: "History saves and loads correctly", hint: "Check Dashboard history list." },
    { id: 9, label: "Export buttons copy the correct content", hint: "Use 'Export All' and 'Copy Plan'." },
    { id: 10, label: "No console errors on core pages", hint: "Open DevTools > Console." }
];

const TestChecklist = () => {
    const [checkedItems, setCheckedItems] = useState({});
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('PRP_TEST_CHECKLIST');
        if (saved) {
            try {
                setCheckedItems(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse checklist", e);
            }
        }
        setLoaded(true);
    }, []);

    useEffect(() => {
        if (loaded) {
            localStorage.setItem('PRP_TEST_CHECKLIST', JSON.stringify(checkedItems));
        }
    }, [checkedItems, loaded]);

    const toggleCheck = (id) => {
        setCheckedItems(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const handleReset = () => {
        if (window.confirm("Are you sure you want to reset the checklist?")) {
            setCheckedItems({});
        }
    };

    const passedCount = Object.values(checkedItems).filter(Boolean).length;
    const allPassed = passedCount === 10;

    if (!loaded) return null;

    return (
        <div className="max-w-3xl mx-auto p-8 space-y-8 animate-in fade-in duration-500 pb-20">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 font-serif flex items-center gap-3">
                        <ClipboardCheck className="w-8 h-8 text-[var(--color-primary)]" />
                        Test Checklist
                    </h1>
                    <p className="text-gray-500 mt-1">Verify all features before shipping.</p>
                </div>
                <Button variant="outline" onClick={handleReset} className="text-gray-500 hover:text-red-500 border-gray-200">
                    <RefreshCw className="w-4 h-4 mr-2" /> Reset
                </Button>
            </div>

            <Card className={`border-l-4 ${allPassed ? 'border-l-green-500' : 'border-l-amber-500'} shadow-lg`}>
                <CardContent className="p-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            Tests Passed: <span className={allPassed ? "text-green-600" : "text-amber-600"}>{passedCount} / 10</span>
                        </h2>
                        {!allPassed ? (
                            <p className="text-amber-600 flex items-center gap-2 mt-1 font-medium">
                                <AlertTriangle className="w-4 h-4" /> Fix issues before shipping.
                            </p>
                        ) : (
                            <p className="text-green-600 flex items-center gap-2 mt-1 font-medium">
                                <CheckCircle2 className="w-4 h-4" /> Ready to ship!
                            </p>
                        )}
                    </div>
                    {allPassed ? (
                        <Link to="/prp/08-ship">
                            <Button className="bg-green-600 hover:bg-green-700 text-white">
                                Go to Ship Page <CheckCircle2 className="w-4 h-4 ml-2" />
                            </Button>
                        </Link>
                    ) : (
                        <Button disabled className="opacity-50 cursor-not-allowed bg-gray-300 text-gray-500">
                            <Lock className="w-4 h-4 mr-2" /> Ship Locked
                        </Button>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Sanity Check Items</CardTitle>
                </CardHeader>
                <CardContent className="space-y-1">
                    {CHECKLIST_ITEMS.map((item) => (
                        <div key={item.id} className="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-lg transition-colors border-b border-gray-100 last:border-0">
                            <div className="pt-0.5">
                                <input
                                    type="checkbox"
                                    id={`check-${item.id}`}
                                    checked={!!checkedItems[item.id]}
                                    onChange={() => toggleCheck(item.id)}
                                    className="w-5 h-5 rounded border-gray-300 text-[var(--color-primary)] focus:ring-[var(--color-primary)] cursor-pointer"
                                />
                            </div>
                            <div className="flex-1">
                                <label htmlFor={`check-${item.id}`} className={`font-medium cursor-pointer select-none ${checkedItems[item.id] ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                                    {item.label}
                                </label>
                                {item.hint && (
                                    <p className="text-xs text-gray-500 mt-1 italic">
                                        Hint: {item.hint}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
};

export default TestChecklist;
