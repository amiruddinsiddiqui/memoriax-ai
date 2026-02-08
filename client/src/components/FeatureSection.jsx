import React from 'react';
import { Brain, Sparkles, Shield, Zap } from 'lucide-react';

const FeatureSection = () => {
    return (
        <div className="hidden lg:block lg:w-1/2">
            <div className="flex flex-col justify-center p-8 lg:p-16 h-full text-white bg-slate-950">
            <div className="max-w-xl space-y-8">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-sm font-medium text-slate-300">
                    <span>Intelligent Memory</span>
                </div>

                <h1 className="text-5xl lg:text-7xl font-bold tracking-tight">
                    MemoriaX <span className="text-slate-400">AI</span>
                </h1>

                <p className="text-xl text-slate-400 leading-relaxed">
                    MemoriaX-AI is an intelligent memory platform that captures, organizes, and retrieves information contextually.
                    Built to function as a second brain, it stores thoughts, notes, facts, and data in a structured system,
                    surfaces the most relevant memory at the right moment with precision,
                    and uses memory decay to fade out less important information over time.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                    <div className="space-y-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center border border-slate-800">
                            <Brain className="w-5 h-5 text-slate-300" />
                        </div>
                        <h3 className="font-semibold text-lg text-slate-200">Contextual Recall</h3>
                        <p className="text-sm text-slate-500">
                            Retrieve memories based on meaning and context, not exact keywords.
                        </p>
                    </div>

                    <div className="space-y-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center border border-slate-800">
                            <Sparkles className="w-5 h-5 text-slate-300" />
                        </div>
                        <h3 className="font-semibold text-lg text-slate-200">Adaptive Memory Decay</h3>
                        <p className="text-sm text-slate-500">
                            Automatically deprioritizes low-value memories while preserving what matters.
                        </p>
                    </div>
                </div>

            </div>

        </div>
        </div>
    );
};

export default FeatureSection;
