'use client';

import { useState } from 'react';

const ACCENT = 'hsl(90, 70%, 50%)';
const SYSTEM_PROMPT = `You are an expert program evaluator and impact measurement specialist with 15+ years of experience in nonprofit program evaluation, logic modeling, and outcomes measurement. Generate a comprehensive outcome evaluation framework based on the user's program information.

Include ALL of the following sections in clean markdown:

# PROGRAM OUTCOME EVALUATION & IMPACT MEASUREMENT FRAMEWORK

## Executive Summary
Brief overview of the evaluation approach, key outcomes, and evaluation questions.

## Program Description
Clear description of the program being evaluated including activities, theory of change, and target population.

## Evaluation Design
- Evaluation type (formative, summative, process, outcome)
- Evaluation questions
- Methodology and data collection approach
- Timeline and milestones

## Outcome Framework
Detailed outcomes at multiple levels:
- Short-term outcomes (knowledge, attitudes, skills)
- Medium-term outcomes (behaviors, practices)
- Long-term outcomes (condition, status change)

## Indicators Matrix
A clear table with:
| Outcome Level | Indicator | Data Source | Collection Method | Frequency | Responsible Party |

## Data Collection Methods
Detailed description of:
- Surveys and instruments
- Interviews and focus groups
- Administrative data
- Observation protocols
- Participatory methods

## Evaluation Tools & Templates
- Pre/post survey templates
- Focus group discussion guide
- Observation checklist
- Case documentation form

## Reporting & Dissemination Plan
How data will be analyzed, reported, and shared with stakeholders.

## Budget Estimate
Realistic evaluation budget as a percentage of program costs (typically 5-15%).

Be specific, practical, and evaluation-expert quality.`;

export default function ImpactEvaluatorPage() {
  const [orgName, setOrgName] = useState('');
  const [program, setProgram] = useState('');
  const [targetPop, setTargetPop] = useState('');
  const [activities, setActivities] = useState('');
  const [duration, setDuration] = useState('');
  const [budget, setBudget] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Organization: ${orgName}\nProgram: ${program}\nTarget Population: ${targetPop}\nActivities: ${activities}\nProgram Duration: ${duration}\nBudget: ${budget}\n\nGenerate an outcome evaluation framework.`,
          systemPrompt: SYSTEM_PROMPT,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="border-b border-gray-800 bg-gray-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold" style={{ background: ACCENT }}>📊</div>
          <div>
            <h1 className="font-bold text-lg">Program Impact Evaluator</h1>
            <p className="text-xs text-gray-400">Outcome Measurement & Evaluation Framework Tool</p>
          </div>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Build Your Evaluation Framework</h2>
          <p className="text-gray-400">Describe your program activities and target population — get a complete outcome evaluation framework with indicators, data collection methods, and reporting templates.</p>
        </div>
        <form onSubmit={handleGenerate} className="space-y-6 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Organization Name</label>
              <input type="text" value={orgName} onChange={(e) => setOrgName(e.target.value)} placeholder="e.g. YouthBuild Alliance"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Program Name</label>
              <input type="text" value={program} onChange={(e) => setProgram(e.target.value)} placeholder="e.g. Youth Construction Training Program"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Target Population</label>
              <input type="text" value={targetPop} onChange={(e) => setTargetPop(e.target.value)} placeholder="e.g. Ages 18-24, opportunity youth in Detroit..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Program Duration</label>
              <input type="text" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="e.g. 6 months, ongoing..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Program Activities — What does your program do?</label>
            <textarea value={activities} onChange={(e) => setActivities(e.target.value)} placeholder="Describe the main activities and services your program provides..."
              rows={4} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 resize-none"
              style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Program Budget (optional)</label>
            <input type="text" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="e.g. $250,000 annually"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} />
          </div>
          <button type="submit" disabled={loading}
            className="w-full md:w-auto px-8 py-3 rounded-lg font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ background: ACCENT }}>
            {loading ? 'Generating Framework...' : 'Generate Evaluation Framework'}
          </button>
          {error && <div className="bg-red-900/30 border border-red-700 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>}
        </form>
        {output && (
          <div className="bg-gray-900 border border-gray-700 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-700 flex items-center justify-between">
              <h3 className="font-semibold text-white">Generated Evaluation Framework</h3>
              <button onClick={() => navigator.clipboard.writeText(output)}
                className="text-xs px-3 py-1.5 rounded-md text-white" style={{ background: `${ACCENT}40` }}>Copy</button>
            </div>
            <div className="px-6 py-6">
              <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono leading-relaxed">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
