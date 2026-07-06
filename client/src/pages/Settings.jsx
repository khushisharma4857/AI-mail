import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Settings() {
  const [apiKey, setApiKey] = useState('');
  const [signature, setSignature] = useState('');
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-semibold mb-6">Settings</h2>
      </motion.div>

      {/* API Configuration */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <h3 className="text-lg font-semibold mb-4">AI Configuration</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-white/60 mb-2">Google Gemini API Key</label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter your API key"
              className="input-field"
            />
            <p className="text-xs text-white/40 mt-2">
              Get your free API key from{' '}
              <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                Google AI Studio
              </a>
            </p>
          </div>
          <button className="btn-primary">Save API Key</button>
        </div>
      </motion.div>

      {/* Email Signature */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <h3 className="text-lg font-semibold mb-4">Email Signature</h3>
        <textarea
          value={signature}
          onChange={(e) => setSignature(e.target.value)}
          placeholder="Best regards,\nYour Name\nYour Company"
          className="input-field min-h-[150px] resize-none"
        />
        <button className="btn-primary mt-4">Save Signature</button>
      </motion.div>

      {/* Gmail Connection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card"
      >
        <h3 className="text-lg font-semibold mb-4">Gmail Integration</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Connect your Gmail account</p>
            <p className="text-sm text-white/60">Send and receive emails directly</p>
          </div>
          <button className="btn-secondary">Connect Gmail</button>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
      >
        <h3 className="text-lg font-semibold mb-4">Notifications</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Email Notifications</p>
            <p className="text-sm text-white/60">Receive updates about your campaigns</p>
          </div>
          <button
            onClick={() => setNotifications(!notifications)}
            className={`w-12 h-6 rounded-full transition-colors ${notifications ? 'bg-primary' : 'bg-white/20'}`}
          >
            <div className={`w-5 h-5 rounded-full bg-white transform transition-transform ${notifications ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
