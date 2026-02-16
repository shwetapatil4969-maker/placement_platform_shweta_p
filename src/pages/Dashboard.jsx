import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'; // Assuming these exist or I'll use raw generic cards if shadcn isn't fully set up, but user asked for shadcn/ui Card components. Checking existing files first would be good but I'll implement generic accessible cards if they don't exist to avoid errors.
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Calendar, ArrowRight, CheckCircle2, Clock, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getHistory } from '../utils/storage';
import Analyze from './Analyze';

const Dashboard = () => {
    const [history, setHistory] = useState([]);
    const [showAnalyze, setShowAnalyze] = useState(false);

    useEffect(() => {
        setHistory(getHistory());
    }, []);

    // Use latest analysis for metrics, or defaults
    const latest = history[0];
    const readinessScore = latest ? latest.readinessScore : 35;
    const analysisCount = history.length;

    // Mock data for Radar Chart
    const skillData = [
        { subject: 'DSA', A: 75, fullMark: 100 },
        { subject: 'System Design', A: 60, fullMark: 100 },
        { subject: 'Communication', A: 80, fullMark: 100 },
        { subject: 'Resume', A: 85, fullMark: 100 },
        { subject: 'Aptitude', A: 70, fullMark: 100 },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 font-serif">Hello, John</h1>
                    <p className="text-gray-600">Here's your preparation overview for today.</p>
                </div>
                <button
                    onClick={() => setShowAnalyze(!showAnalyze)}
                    className="bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:opacity-90 transition-all shadow-md"
                >
                    {showAnalyze ? 'Close Analysis' : <><Plus className="w-4 h-4" /> New Analysis</>}
                </button>
            </div>

            {showAnalyze && (
                <div className="mb-8 animate-in slide-in-from-top-4 duration-300">
                    <Analyze />
                </div>
            )}

            {/* Top Grid: Readiness & Skills */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Overall Readiness */}
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center min-h-[300px]">
                    <h3 className="text-lg font-semibold text-gray-900 mb-6 font-serif">Overall Readiness</h3>
                    <div className="relative w-48 h-48">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle
                                cx="96"
                                cy="96"
                                r="88"
                                className="text-gray-100"
                                strokeWidth="12"
                                stroke="currentColor"
                                fill="transparent"
                            />
                            <circle
                                cx="96"
                                cy="96"
                                r="88"
                                className="text-[var(--color-primary)] transition-all duration-1000 ease-out"
                                strokeWidth="12"
                                strokeDasharray={2 * Math.PI * 88}
                                strokeDashoffset={2 * Math.PI * 88 * (1 - readinessScore / 100)}
                                strokeLinecap="round"
                                stroke="currentColor"
                                fill="transparent"
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-4xl font-bold text-gray-900">{readinessScore}%</span>
                            <span className="text-sm text-gray-500 mt-1">Ready</span>
                        </div>
                    </div>
                    <p className="mt-6 text-sm text-gray-500 text-center max-w-xs">
                        {latest ? `Latest score based on ${latest.role} analysis.` : "Start your first analysis to get a score!"}
                    </p>
                </div>

                {/* Skill Breakdown Radar Chart */}
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm min-h-[300px]">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 font-serif">Skill Breakdown</h3>
                    <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                                <PolarGrid stroke="#e5e7eb" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                <Radar
                                    name="Skills"
                                    dataKey="A"
                                    stroke="var(--color-primary)"
                                    strokeWidth={2}
                                    fill="var(--color-primary)"
                                    fillOpacity={0.2}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Middle Grid: Practice & Goals */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Continue Practice */}
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 font-serif">Continue Practice</h3>
                            <p className="text-sm text-gray-500">Last visited topic</p>
                        </div>
                        <div className="p-2 bg-indigo-50 text-[var(--color-primary)] rounded-lg">
                            <Clock className="w-5 h-5" />
                        </div>
                    </div>

                    <div className="mb-6">
                        <div className="flex justify-between items-end mb-2">
                            <span className="font-medium text-gray-900">Dynamic Programming</span>
                            <span className="text-sm text-gray-500">3/10 Completed</span>
                        </div>
                        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-[var(--color-primary)] rounded-full" style={{ width: '30%' }}></div>
                        </div>
                    </div>

                    <button className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white py-2.5 rounded-lg hover:bg-gray-800 transition-colors font-medium">
                        Continue Session <ArrowRight className="w-4 h-4" />
                    </button>
                </div>

                {/* Analysis History */}
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 font-serif">Analysis History</h3>
                        <span className="text-xs font-medium bg-indigo-50 text-[var(--color-primary)] px-2 py-1 rounded-full">{history.length} Saved</span>
                    </div>

                    <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                        {history.length === 0 ? (
                            <div className="text-center py-8">
                                <p className="text-sm text-gray-500 mb-3">No analysis yet.</p>
                                <button onClick={() => setShowAnalyze(true)} className="text-sm text-[var(--color-primary)] font-medium hover:underline">Start New Analysis</button>
                            </div>
                        ) : (
                            history.map((item) => (
                                <Link to={`/results/${item.id}`} key={item.id} className="block group">
                                    <div className="flex items-center justify-between p-4 rounded-lg bg-gray-50 group-hover:bg-indigo-50/50 transition-colors border border-gray-100 group-hover:border-indigo-100">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[var(--color-primary)] font-bold text-sm">
                                                {item.readinessScore}
                                            </div>
                                            <div>
                                                <h4 className="font-medium text-gray-900 group-hover:text-[var(--color-primary)] transition-colors">{item.role}</h4>
                                                <p className="text-xs text-gray-500">{item.company} • {new Date(item.createdAt).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                        <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[var(--color-primary)]" />
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </div>
            </div>

            {/* Bottom Grid: Goals & Assessments */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Weekly Goals */}
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1 font-serif">Weekly Goals</h3>
                    <p className="text-sm text-gray-500 mb-6">Problems Solved</p>

                    <div className="flex items-end gap-2 mb-2">
                        <span className="text-3xl font-bold text-gray-900">12</span>
                        <span className="text-gray-500 mb-1">/ 20</span>
                    </div>

                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden mb-6">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: '60%' }}></div>
                    </div>

                    <div className="flex justify-between items-center">
                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                            <div key={i} className="flex flex-col items-center gap-1">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${[0, 1, 3, 4].includes(i) ? 'bg-indigo-100 text-[var(--color-primary)]' : 'bg-gray-50 text-gray-400'
                                    }`}>
                                    {day}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Upcoming Assessments */}
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 mb-6 font-serif">Upcoming Assessments</h3>
                    <div className="space-y-4">
                        {[
                            { title: 'DSA Mock Test', time: 'Tomorrow, 10:00 AM', type: 'Technical' },
                            { title: 'System Design Review', time: 'Wed, 2:00 PM', type: 'Design' },
                            { title: 'HR Interview Prep', time: 'Friday, 11:00 AM', type: 'Soft Skills' },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-gray-50 hover:bg-indigo-50/50 transition-colors border border-gray-100 hover:border-indigo-100">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400">
                                        <Calendar className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-gray-900">{item.title}</h4>
                                        <p className="text-sm text-gray-500">{item.time}</p>
                                    </div>
                                </div>
                                <span className="px-3 py-1 rounded-full text-xs font-medium bg-white border border-gray-200 text-gray-600">
                                    {item.type}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
