import { useState } from 'react';
import { motion } from 'framer-motion';

const campaigns = [
  { id: 1, name: 'Q4 Outreach', status: 'Active', sent: 250, opened: 180, replied: 45, progress: 72 },
  { id: 2, name: 'School Partnerships', status: 'Scheduled', sent: 0, opened: 0, replied: 0, progress: 0 },
  { id: 3, name: 'Product Launch', status: 'Completed', sent: 500, opened: 420, replied: 98, progress: 100 },
];

export default function Campaigns() {
  const [showNewCampaign, setShowNewCampaign] = useState(false);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <h2 className="text-2xl font-semibold">Email Campaigns</h2>
        <button onClick={() => setShowNewCampaign(true)} className="btn-primary">
          + New Campaign
        </button>
      </motion.div>

      {/* Campaigns List */}
      <div className="space-y-4">
        {campaigns.map((campaign, index) => (
          <motion.div
            key={campaign.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold">{campaign.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    campaign.status === 'Active' ? 'bg-green-400/20 text-green-400' :
                    campaign.status === 'Scheduled' ? 'bg-yellow-400/20 text-yellow-400' :
                    'bg-gray-400/20 text-gray-400'
                  }`}>
                    {campaign.status}
                  </span>
                </div>
                <div className="flex gap-6 text-sm text-white/60">
                  <span><strong className="text-white">{campaign.sent}</strong> Sent</span>
                  <span><strong className="text-white">{campaign.opened}</strong> Opened</span>
                  <span><strong className="text-white">{campaign.replied}</strong> Replied</span>
                </div>
              </div>
              <div className="w-full md:w-48">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-white/60">Progress</span>
                  <span className="text-primary">{campaign.progress}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${campaign.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* New Campaign Modal Placeholder */}
      {showNewCampaign && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card w-full max-w-2xl"
          >
            <h3 className="text-xl font-semibold mb-6">Create New Campaign</h3>
            <div className="space-y-4">
              <input type="text" placeholder="Campaign Name" className="input-field" />
              <textarea placeholder="Email Content" className="input-field min-h-[150px]" />
              <div className="flex gap-3">
                <button className="btn-primary flex-1">Launch Campaign</button>
                <button onClick={() => setShowNewCampaign(false)} className="btn-secondary">Cancel</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
