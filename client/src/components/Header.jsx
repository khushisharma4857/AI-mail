import { motion } from 'framer-motion';

export default function Header({ sidebarOpen, setSidebarOpen }) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass border-b border-white/10 sticky top-0 z-40"
    >
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors lg:hidden"
          >
            ☰
          </button>
          <div>
            <h1 className="text-2xl font-semibold gradient-text">Welcome back</h1>
            <p className="text-sm text-white/50">Manage your emails with AI power</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-white/10 rounded-lg transition-colors relative">
            🔔
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
          </button>
          <button className="btn-primary text-sm py-2 px-4">
            + Quick Action
          </button>
        </div>
      </div>
    </motion.header>
  );
}
