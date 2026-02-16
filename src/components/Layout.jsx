import React from 'react';
import { cn } from '../lib/utils';
import { CheckCircle2, Circle, Clock, LayoutTemplate } from 'lucide-react';
import { Button } from './ui/Button';

export const Layout = ({
    projectName = "KodNest Build",
    currentStep = 1,
    totalSteps = 5,
    status = "not-started", // not-started, in-progress, shipped
    title,
    subtitle,
    workspace,
    panel,
    proofState = { ui: false, logic: false, test: false, deployed: false }
}) => {
    return (
        <div className="min-h-screen bg-background flex flex-col font-sans transition-colors duration-300">

            {/* Top Bar */}
            <header className="h-16 border-b border-gray-200 bg-white/50 backdrop-blur-sm px-8 flex items-center justify-between sticky top-0 z-50">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center text-white font-serif font-bold">K</div>
                    <span className="font-medium text-foreground tracking-tight">{projectName}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground bg-gray-100/50 px-3 py-1 rounded-full border border-gray-200/50">
                    <span className="font-medium text-foreground">Step {currentStep}</span>
                    <span className="text-gray-400">/</span>
                    <span>{totalSteps}</span>
                </div>

                <div>
                    <StatusBadge status={status} />
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 flex flex-col max-w-[1400px] w-full mx-auto px-8 py-12">

                {/* Context Header */}
                <div className="mb-12 max-w-4xl">
                    <h1 className="text-4xl font-serif font-bold text-foreground mb-3 tracking-tight">{title}</h1>
                    <p className="text-lg text-gray-500 font-light max-w-2xl leading-relaxed">{subtitle}</p>
                </div>

                {/* Workspace + Panel */}
                <div className="flex flex-1 gap-12 items-start h-full">
                    {/* Primary Workspace (70%) */}
                    <section className="flex-[7] min-w-0">
                        {workspace}
                    </section>

                    {/* Secondary Panel (30%) */}
                    <aside className="flex-[3] sticky top-24 space-y-6">
                        {panel}
                    </aside>
                </div>

            </main>

            {/* Proof Footer */}
            <footer className="border-t border-gray-200 bg-white/80 backdrop-blur-md p-4 fixed bottom-0 left-0 right-0 z-50">
                <div className="max-w-[1400px] mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Proof of Work</span>
                        <div className="flex items-center gap-6">
                            <ProofItem label="UI Built" checked={proofState.ui} />
                            <ProofItem label="Logic Working" checked={proofState.logic} />
                            <ProofItem label="Test Passed" checked={proofState.test} />
                            <ProofItem label="Deployed" checked={proofState.deployed} />
                        </div>
                    </div>
                    <Button variant="primary" size="sm" className="px-6">Next Step</Button>
                </div>
            </footer>
            <div className="h-20" /> {/* Spacer for fixed footer */}
        </div>
    );
};

/* Sub-components */

const StatusBadge = ({ status }) => {
    const styles = {
        'not-started': 'bg-gray-100 text-gray-600 border-gray-200',
        'in-progress': 'bg-amber-50 text-amber-700 border-amber-200',
        'shipped': 'bg-green-50 text-green-700 border-green-200',
    };

    const labels = {
        'not-started': 'Not Started',
        'in-progress': 'In Progress',
        'shipped': 'Shipped',
    };

    return (
        <span className={cn("text-xs font-medium px-2.5 py-1 rounded-md border", styles[status])}>
            {labels[status]}
        </span>
    );
};

const ProofItem = ({ label, checked }) => (
    <label className="flex items-center gap-2 cursor-pointer group">
        <div className={cn(
            "w-4 h-4 rounded border flex items-center justify-center transition-all",
            checked ? "bg-accent border-accent text-white" : "border-gray-300 bg-white group-hover:border-accent/50"
        )}>
            {checked && <CheckCircle2 className="w-3 h-3" />}
        </div>
        <span className={cn("text-sm transition-colors", checked ? "text-foreground font-medium" : "text-gray-500")}>
            {label}
        </span>
    </label>
);
