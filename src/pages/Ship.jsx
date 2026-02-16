import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Lock, Rocket, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Ship = () => {
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [checklistData, setChecklistData] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        const saved = localStorage.getItem('PRP_TEST_CHECKLIST');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                setChecklistData(parsed);
                const passedCount = Object.values(parsed).filter(Boolean).length;
                if (passedCount === 10) {
                    setIsUnlocked(true);
                }
            } catch (e) {
                console.error("Failed to parse checklist", e);
            }
        }
    }, []);

    const handleReset = () => {
        if (window.confirm("Are you sure you want to reset the checklist? This will lock the shipping page.")) {
            localStorage.removeItem('PRP_TEST_CHECKLIST');
            setIsUnlocked(false);
            setChecklistData({});
            navigate('/prp/07-test');
        }
    };

    if (!isUnlocked) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 space-y-6 animate-in zoom-in duration-300">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <Lock className="w-12 h-12 text-gray-400" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900">Shipping Locked</h1>
                <p className="text-gray-500 max-w-md">
                    You cannot ship this version until all 10 verification tests have passed.
                    Please complete the checklist first.
                </p>
                <Link to="/prp/07-test">
                    <Button className="bg-[var(--color-primary)] hover:opacity-90 text-white px-8 py-3 rounded-full text-lg">
                        Go to Test Checklist
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-8 space-y-8 animate-in fade-in duration-700 pb-20">
            <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                    <Rocket className="w-10 h-10 text-green-600" />
                </div>
                <h1 className="text-4xl font-bold text-gray-900 font-serif">Ready to Ship!</h1>
                <p className="text-xl text-gray-600">
                    All systems go. The Placement Readiness Platform is hardened and verified.
                </p>
            </div>

            <Card className="border-green-200 bg-green-50/50 shadow-xl">
                <CardContent className="p-10 text-center space-y-6">
                    <div className="flex justify-center gap-4">
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-green-100">
                            <span className="block text-3xl font-bold text-green-600">10/10</span>
                            <span className="text-xs text-gray-500 uppercase tracking-wide">Tests Passed</span>
                        </div>
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-green-100">
                            <span className="block text-3xl font-bold text-green-600">100%</span>
                            <span className="text-xs text-gray-500 uppercase tracking-wide">Confidence</span>
                        </div>
                    </div>

                    <div className="max-w-md mx-auto bg-white p-6 rounded-lg border border-gray-100 text-left">
                        <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-green-500" /> Hardening Complete
                        </h3>
                        <ul className="text-sm text-gray-600 space-y-2 list-disc pl-5">
                            <li>Strict schema enforced</li>
                            <li>Input validation active</li>
                            <li>Score stability guaranteed</li>
                            <li>Data corruption handling enabled</li>
                        </ul>
                    </div>

                    <div className="pt-6 border-t border-green-200/50">
                        <Button variant="outline" onClick={handleReset} className="text-gray-500 hover:text-red-500 hover:bg-red-50 border-gray-200">
                            <RefreshCw className="w-4 h-4 mr-2" /> Reset Checklist
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Ship;
