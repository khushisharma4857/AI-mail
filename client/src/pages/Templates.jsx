import { motion } from 'framer-motion';

const templates = [
  { id: 1, title: 'Cold Outreach', category: 'Sales', preview: 'Hi {{name}}, I noticed your company...' },
  { id: 2, title: 'Follow-up #1', category: 'Follow-up', preview: 'Just wanted to follow up on my previous email...' },
  { id: 3, title: 'Meeting Request', category: 'Sales', preview: 'Would you be available for a quick call...' },
  { id: 4, title: 'Proposal Submission', category: 'Business', preview: 'Thank you for the opportunity to submit...' },
  { id: 5, title: 'Thank You Note', category: 'General', preview: 'Thank you so much for your time today...' },
  { id: 6, title: 'Product Introduction', category: 'Marketing', preview: 'I am excited to introduce our new product...' },
];

export default function Templates() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <h2 className="text-2xl font-semibold">Email Templates</h2>
        <button className="btn-primary">+ Create Template</button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="card group cursor-pointer hover:border-primary/50 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <span className="px-3 py-1 rounded-full text-xs bg-primary/20 text-primary">
                {template.category}
              </span>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                <button className="p-1 hover:bg-white/10 rounded">✏️</button>
                <button className="p-1 hover:bg-white/10 rounded">🗑️</button>
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-2">{template.title}</h3>
            <p className="text-white/60 text-sm line-clamp-3">{template.preview}</p>
            <div className="mt-4 pt-4 border-t border-white/10 flex gap-2">
              <button className="text-xs text-primary hover:underline">Use Template</button>
              <button className="text-xs text-white/60 hover:text-white">Edit</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
