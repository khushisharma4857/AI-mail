import { motion } from 'framer-motion';

const metrics = [
  { label: 'Total Emails Sent', value: '12,458', change: '+15%', trend: 'up' },
  { label: 'Open Rate', value: '68.5%', change: '+5%', trend: 'up' },
  { label: 'Reply Rate', value: '24.3%', change: '+12%', trend: 'up' },
  { label: 'Meetings Booked', value: '156', change: '+28%', trend: 'up' },
  { label: 'Conversion Rate', value: '8.7%', change: '-2%', trend: 'down' },
];

export default function Analytics() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-semibold mb-6">Analytics Dashboard</h2>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {metrics.map((metric, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="card"
          >
            <p className="text-xs text-white/60 mb-2">{metric.label}</p>
            <p className="text-2xl font-bold mb-2">{metric.value}</p>
            <span className={`text-xs ${metric.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
              {metric.change} from last month
            </span>
          </motion.div>
        ))}
      </div>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <h3 className="text-lg font-semibold mb-4">Email Performance Over Time</h3>
          <div className="h-64 flex items-end justify-between gap-2 px-4">
            {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 95, 80].map((height, i) => (
              <div
                key={i}
                className="flex-1 bg-primary/50 rounded-t hover:bg-primary transition-colors"
                style={{ height: `${height}%` }}
              ></div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-white/40">
            <span>Jan</span><span>Dec</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <h3 className="text-lg font-semibold mb-4">Campaign Breakdown</h3>
          <div className="space-y-4">
            {[
              { name: 'Q4 Outreach', percentage: 45, color: 'bg-primary' },
              { name: 'School Partnerships', percentage: 30, color: 'bg-blue-500' },
              { name: 'Product Launch', percentage: 15, color: 'bg-green-500' },
              { name: 'Follow-ups', percentage: 10, color: 'bg-yellow-500' },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{item.name}</span>
                  <span>{item.percentage}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
