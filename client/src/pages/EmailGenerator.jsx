import { useState } from 'react';
import { motion } from 'framer-motion';

export default function EmailGenerator() {
  const [prompt, setPrompt] = useState('');
  const [tone, setTone] = useState('professional');
  const [generatedEmail, setGeneratedEmail] = useState(null);
  const [loading, setLoading] = useState(false);

  const tones = [
    { id: 'professional', label: 'Professional', icon: '💼' },
    { id: 'friendly', label: 'Friendly', icon: '😊' },
    { id: 'sales', label: 'Sales', icon: '📈' },
    { id: 'formal', label: 'Formal', icon: '🎩' },
  ];

  const handleGenerate = async () => {
    setLoading(true);
    // Simulate AI generation
    setTimeout(() => {
      setGeneratedEmail({
        subject: 'Proposal for Educational Technology Solutions',
        body: `Dear ABC School Administration,\n\nI hope this email finds you well. I am writing to introduce our comprehensive ERP solution designed specifically for educational institutions like yours.\n\nOur platform offers:\n• Student Information Management\n• Attendance Tracking\n• Grade Management\n• Parent Communication Portal\n• Financial Management\n\nWe would love to schedule a demo to show you how our solution can streamline your operations and improve efficiency.\n\nWould you be available for a brief call next week?\n\nBest regards,\n[Your Name]`,
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <h2 className="text-2xl font-semibold mb-6">AI Email Generator</h2>
        
        {/* Tone Selection */}
        <div className="mb-6">
          <label className="block text-sm text-white/60 mb-3">Select Tone</label>
          <div className="flex flex-wrap gap-3">
            {tones.map((t) => (
              <button
                key={t.id}
                onClick={() => setTone(t.id)}
                className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all ${
                  tone === t.id
                    ? 'bg-primary text-white'
                    : 'glass hover:bg-white/10 text-white/70'
                }`}
              >
                <span>{t.icon}</span>
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Prompt Input */}
        <div className="mb-6">
          <label className="block text-sm text-white/60 mb-3">
            Describe what you want to write
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., Send an ERP proposal to ABC School..."
            className="input-field min-h-[120px] resize-none"
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={!prompt || loading}
          className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <span className="animate-spin">⚡</span>
              Generating...
            </>
          ) : (
            <>
              <span>✨</span>
              Generate with AI
            </>
          )}
        </button>
      </motion.div>

      {/* Generated Email */}
      {generatedEmail && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Generated Email</h3>
            <div className="flex gap-2">
              <button className="btn-secondary text-sm py-2 px-4">Improve</button>
              <button className="btn-secondary text-sm py-2 px-4">Shorten</button>
              <button className="btn-secondary text-sm py-2 px-4">Expand</button>
              <button className="btn-secondary text-sm py-2 px-4">Regenerate</button>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs text-white/40 mb-1">Subject</label>
              <input
                type="text"
                defaultValue={generatedEmail.subject}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs text-white/40 mb-1">Body</label>
              <textarea
                defaultValue={generatedEmail.body}
                className="input-field min-h-[300px] resize-none whitespace-pre-line"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button className="btn-primary flex-1">Send Email</button>
            <button className="btn-secondary">Save Draft</button>
            <button className="btn-outline">Copy</button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
