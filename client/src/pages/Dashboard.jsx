import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const stats = [
  { label: 'Emails Sent', value: '1,234', change: '+12%', icon: '📧' },
  { label: 'Reply Rate', value: '68.5%', change: '+5%', icon: '💬' },
  { label: 'Meetings Booked', value: '47', change: '+18%', icon: '📅' },
  { label: 'Active Campaigns', value: '12', change: '+3', icon: '🚀' },
];

const recentActivity = [
  { action: 'Email sent to', target: 'john@example.com', time: '2 min ago', status: 'sent' },
  { action: 'Campaign launched', target: 'Q4 Outreach', time: '1 hour ago', status: 'active' },
  { action: 'Reply received from', target: 'sarah@company.com', time: '3 hours ago', status: 'reply' },
  { action: 'Meeting booked with', target: 'Mike Johnson', time: 'Yesterday', status: 'meeting' },
  { action: 'Contact added', target: 'lisa@startup.io', time: 'Yesterday', status: 'new' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card"
          >
            <div className="flex items-start justify-between mb-4">
              <span className="text-3xl">{stat.icon}</span>
              <span className={`text-sm ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
            <p className="text-white/60 text-sm">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/generate" className="card group cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
              ✉️
            </div>
            <div>
              <h3 className="font-semibold">Generate Email</h3>
              <p className="text-white/60 text-sm">Create AI-powered emails</p>
            </div>
          </div>
        </Link>
        <Link to="/campaigns" className="card group cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
              🚀
            </div>
            <div>
              <h3 className="font-semibold">Create Campaign</h3>
              <p className="text-white/60 text-sm">Launch bulk email campaigns</p>
            </div>
          </div>
        </Link>
        <Link to="/contacts" className="card group cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
              👥
            </div>
            <div>
              <h3 className="font-semibold">Upload Contacts</h3>
              <p className="text-white/60 text-sm">Import or add new contacts</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <h2 className="text-xl font-semibold mb-6">Recent Activity</h2>
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between py-3 border-b border-white/5 last:border-0"
            >
              <div className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full ${
                  activity.status === 'sent' ? 'bg-blue-400' :
                  activity.status === 'active' ? 'bg-green-400' :
                  activity.status === 'reply' ? 'bg-yellow-400' :
                  activity.status === 'meeting' ? 'bg-purple-400' : 'bg-gray-400'
                }`}></div>
                <div>
                  <p className="text-sm">
                    <span className="text-white/80">{activity.action}</span>{' '}
                    <span className="text-primary font-medium">{activity.target}</span>
                  </p>
                </div>
              </div>
              <span className="text-xs text-white/40">{activity.time}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
