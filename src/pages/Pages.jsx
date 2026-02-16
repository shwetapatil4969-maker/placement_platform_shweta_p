import React from 'react';
import { Rocket, Code, ClipboardList, BookOpen, User, Bell } from 'lucide-react';
import Dashboard from './Dashboard';
import { Button } from '../components/ui/Button';

export { Dashboard };

const ComingSoon = ({ title, description, icon: Icon, badge }) => (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 animate-in fade-in duration-500">
        <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-4 relative">
            <Icon className="w-10 h-10 text-[var(--color-primary)]" />
            <div className="absolute -top-2 -right-2 bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full border border-amber-200">
                {badge || "Coming Soon"}
            </div>
        </div>

        <div className="space-y-2 max-w-md">
            <h1 className="text-4xl font-bold text-gray-900 font-serif">{title}</h1>
            <p className="text-lg text-gray-500 leading-relaxed">{description}</p>
        </div>

        <div className="pt-6">
            <Button variant="outline" className="gap-2 text-gray-600 border-gray-300 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-all">
                <Bell className="w-4 h-4" /> Notify Me When Live
            </Button>
        </div>
    </div>
);

export const Practice = () => (
    <ComingSoon
        title="Practice Arena"
        description="A curated collection of coding problems tailored to your target companies. Filter by difficulty, topic, and company tags."
        icon={Code}
        badge="In Development"
    />
);

export const Assessments = () => (
    <ComingSoon
        title="Mock Assessments"
        description="Full-length timed tests that mimic real-world placement exams. Get detailed performance analytics after every session."
        icon={ClipboardList}
        badge="Beta Access"
    />
);

export const Resources = () => (
    <ComingSoon
        title="Study Materials"
        description="High-quality cheat sheets, system design guides, and interview handbooks compiled by industry veterans."
        icon={BookOpen}
        badge="Curating"
    />
);

export const Profile = () => (
    <ComingSoon
        title="User Profile"
        description="Manage your learning streak, connected accounts, and personal preferences. Your unified identity across the platform."
        icon={User}
        badge="Up Next"
    />
);
