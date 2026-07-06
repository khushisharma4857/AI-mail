import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { NavLink } from 'react-router-dom';

const menuItems = [
  { icon: '📊', label: 'Dashboard', path: '/dashboard' },
  { icon: '✉️', label: 'Generate Email', path: '/generate' },
  { icon: '👥', label: 'Contacts', path: '/contacts' },
  { icon: '📝', label: 'Templates', path: '/templates' },
  { icon: '🚀', label: 'Campaigns', path: '/campaigns' },
  { icon: '📈', label: 'Analytics', path: '/analytics' },
  { icon: '⚙️', label: 'Settings', path: '/settings' },
];

export default function Sidebar({ isOpen, setIsOpen }) {
  const { user, logout } = useAuth();

  return (
    <motion.aside
      initial={false}
      animate={{ width: isOpen ? 256 : 80 }}
      className="fixed left-0 top-0 h-screen glass border-r border-white/10 z-50"
    >
      <div className="flex flex-col h-full p-4">
        {/* Logo */}
        <div className={`flex items-center gap-3 mb-8 ${isOpen ? 'justify-start' : 'justify-center'}`}>
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-xl">
            Y
          </div>
          {isOpen && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xl font-semibold gradient-text"
            >
              YantraMail AI
            </motion.span>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'bg-primary/20 text-primary border border-primary/30'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                } ${!isOpen && 'justify-center'}`
              }
            >
              <span className="text-xl">{item.icon}</span>
              {isOpen && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="font-medium"
                >
                  {item.label}
                </motion.span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User Section */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-auto pt-4 border-t border-white/10"
          >
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-red-600 flex items-center justify-center text-white font-semibold">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user?.name || 'User'}</p>
                <p className="text-xs text-white/50 truncate">{user?.email || 'user@example.com'}</p>
              </div>
              <button
                onClick={logout}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                title="Logout"
              >
                🚪
              </button>
            </div>
          </motion.div>
        )}

        {/* Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-primary border-2 border-background flex items-center justify-center text-white text-xs hover:bg-red-600 transition-colors"
        >
          {isOpen ? '◀' : '▶'}
        </button>
      </div>
    </motion.aside>
  );
}
