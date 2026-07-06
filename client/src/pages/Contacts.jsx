import { useState } from 'react';
import { motion } from 'framer-motion';

const initialContacts = [
  { id: 1, name: 'John Smith', email: 'john@school.edu', company: 'ABC School', group: 'Schools', tags: ['Decision Maker'] },
  { id: 2, name: 'Sarah Johnson', email: 'sarah@clinic.com', company: 'Health Clinic', group: 'Clinics', tags: ['Follow-up'] },
  { id: 3, name: 'Mike Brown', email: 'mike@business.io', company: 'Tech Startup', group: 'Businesses', tags: ['Hot Lead'] },
  { id: 4, name: 'Emily Davis', email: 'emily@academy.org', company: 'City Academy', group: 'Schools', tags: [] },
];

export default function Contacts() {
  const [contacts] = useState(initialContacts);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('All');

  const groups = ['All', 'Schools', 'Clinics', 'Businesses'];

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGroup = selectedGroup === 'All' || contact.group === selectedGroup;
    return matchesSearch && matchesGroup;
  });

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row gap-4 items-center justify-between"
      >
        <div className="relative w-full md:w-96">
          <input
            type="text"
            placeholder="Search contacts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40">🔍</span>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary">Import CSV</button>
          <button className="btn-primary">+ Add Contact</button>
        </div>
      </motion.div>

      {/* Group Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {groups.map((group) => (
          <button
            key={group}
            onClick={() => setSelectedGroup(group)}
            className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
              selectedGroup === group
                ? 'bg-primary text-white'
                : 'glass hover:bg-white/10 text-white/70'
            }`}
          >
            {group}
          </button>
        ))}
      </div>

      {/* Contacts Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-4 px-4 text-sm text-white/60 font-medium">Name</th>
                <th className="text-left py-4 px-4 text-sm text-white/60 font-medium">Email</th>
                <th className="text-left py-4 px-4 text-sm text-white/60 font-medium">Company</th>
                <th className="text-left py-4 px-4 text-sm text-white/60 font-medium">Group</th>
                <th className="text-left py-4 px-4 text-sm text-white/60 font-medium">Tags</th>
                <th className="text-right py-4 px-4 text-sm text-white/60 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredContacts.map((contact, index) => (
                <motion.tr
                  key={contact.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-red-600 flex items-center justify-center text-sm font-semibold">
                        {contact.name.charAt(0)}
                      </div>
                      <span>{contact.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-white/70">{contact.email}</td>
                  <td className="py-4 px-4 text-white/70">{contact.company}</td>
                  <td className="py-4 px-4">
                    <span className="px-3 py-1 rounded-full text-xs bg-white/10">
                      {contact.group}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex gap-1 flex-wrap">
                      {contact.tags.map((tag, i) => (
                        <span key={i} className="px-2 py-1 rounded-md text-xs bg-primary/20 text-primary">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">✏️</button>
                    <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">🗑️</button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
