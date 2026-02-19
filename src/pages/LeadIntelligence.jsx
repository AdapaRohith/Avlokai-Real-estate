import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  UserPlus,
  Search,
  ArrowUpDown,
  Flame,
  ThermometerSun,
  Snowflake,
  ChevronDown,
  MapPin,
  IndianRupee,
  Briefcase,
  Building2,
} from 'lucide-react';
import { sampleLeads, formatCurrency } from '../data/mockData';

const getLeadBadge = (type) => {
  if (type === 'Hot Buyer') return 'badge-safe';
  if (type === 'Warm') return 'badge-moderate';
  return 'badge-high-risk';
};

const getLeadIcon = (type) => {
  if (type === 'Hot Buyer') return Flame;
  if (type === 'Warm') return ThermometerSun;
  return Snowflake;
};

export default function LeadIntelligence() {
  const [leads, setLeads] = useState(sampleLeads);
  const [sortKey, setSortKey] = useState('score');
  const [sortDir, setSortDir] = useState('desc');
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [newLead, setNewLead] = useState({
    name: '',
    budget: '',
    location: '',
    loanRequired: true,
    income: '10-15L',
  });
  const [scoredLead, setScoredLead] = useState(null);

  const sorted = useMemo(() => {
    let filtered = leads.filter(
      (l) =>
        l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.location.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return filtered.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'number')
        return sortDir === 'asc' ? av - bv : bv - av;
      return sortDir === 'asc'
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
  }, [leads, sortKey, sortDir, searchTerm]);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const scoreLead = () => {
    const budget = parseInt(newLead.budget) || 5000000;
    let score = 40;
    if (budget > 10000000) score += 25;
    else if (budget > 5000000) score += 15;
    if (!newLead.loanRequired) score += 15;
    if (newLead.income === '25-50L' || newLead.income === '50L+') score += 12;
    else if (newLead.income === '15-25L') score += 8;
    score = Math.min(score, 100);

    let type = 'Low Intent';
    if (score >= 75) type = 'Hot Buyer';
    else if (score >= 50) type = 'Warm';

    const agents = ['Priya S.', 'Amit R.', 'Meera K.', 'Rahul D.'];
    const agent = agents[Math.floor(Math.random() * agents.length)];

    const lead = {
      id: leads.length + 1,
      name: newLead.name || 'New Lead',
      budget,
      location: newLead.location || 'Not Specified',
      loanRequired: newLead.loanRequired,
      income: newLead.income,
      score,
      type,
      agent,
      date: new Date().toISOString().split('T')[0],
    };

    setScoredLead(lead);
    setLeads((prev) => [lead, ...prev]);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Lead Intelligence
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            AI-powered lead scoring & buyer classification
          </p>
        </div>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setScoredLead(null);
          }}
          className="btn-primary flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" /> New Lead
        </button>
      </div>

      {/* Lead Capture Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-brand-500" /> Lead Capture
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-500 mb-1 block">
                    Name
                  </label>
                  <input
                    className="input-field"
                    placeholder="Full Name"
                    value={newLead.name}
                    onChange={(e) =>
                      setNewLead((l) => ({ ...l, name: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 mb-1 block">
                    Budget (₹)
                  </label>
                  <div className="relative">
                    <IndianRupee className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      className="input-field pl-10"
                      type="number"
                      placeholder="8000000"
                      value={newLead.budget}
                      onChange={(e) =>
                        setNewLead((l) => ({ ...l, budget: e.target.value }))
                      }
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 mb-1 block">
                    Preferred Location
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      className="input-field pl-10"
                      placeholder="City"
                      value={newLead.location}
                      onChange={(e) =>
                        setNewLead((l) => ({ ...l, location: e.target.value }))
                      }
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 mb-1 block">
                    Income Range
                  </label>
                  <select
                    className="input-field"
                    value={newLead.income}
                    onChange={(e) =>
                      setNewLead((l) => ({ ...l, income: e.target.value }))
                    }
                  >
                    <option value="5-8L">₹5-8 LPA</option>
                    <option value="8-10L">₹8-10 LPA</option>
                    <option value="10-15L">₹10-15 LPA</option>
                    <option value="15-25L">₹15-25 LPA</option>
                    <option value="25-50L">₹25-50 LPA</option>
                    <option value="50L+">₹50L+ LPA</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 mb-1 block">
                    Loan Required?
                  </label>
                  <div className="flex gap-2 mt-0.5">
                    {[true, false].map((v) => (
                      <button
                        key={String(v)}
                        onClick={() =>
                          setNewLead((l) => ({ ...l, loanRequired: v }))
                        }
                        className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-all ${
                          newLead.loanRequired === v
                            ? 'bg-brand-50 dark:bg-brand-950/40 border-brand-300 dark:border-brand-700 text-brand-700 dark:text-brand-400'
                            : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-500'
                        }`}
                      >
                        {v ? 'Yes' : 'No'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 mt-5">
                <button onClick={scoreLead} className="btn-primary">
                  Score Lead
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>

              {/* Scored Result */}
              <AnimatePresence>
                {scoredLead && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 p-4 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
                  >
                    <div className="flex items-center gap-4 flex-wrap">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-brand-600">
                          {scoredLead.score}
                        </p>
                        <p className="text-xs text-gray-500">Lead Score</p>
                      </div>
                      <div>
                        <span className={getLeadBadge(scoredLead.type)}>
                          {scoredLead.type}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">
                        <p>
                          <Building2 className="w-3.5 h-3.5 inline mr-1" />
                          Suggested: Skyline Residency, Gachibowli
                        </p>
                        <p>
                          <Briefcase className="w-3.5 h-3.5 inline mr-1" />
                          Assigned Agent: {scoredLead.agent}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lead Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="card overflow-hidden"
      >
        {/* Search */}
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
            Lead Pipeline ({sorted.length})
          </h3>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              className="input-field pl-9 w-56"
              placeholder="Search leads..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {[
                  { key: 'name', label: 'Name' },
                  { key: 'location', label: 'Location' },
                  { key: 'budget', label: 'Budget' },
                  { key: 'income', label: 'Income' },
                  { key: 'score', label: 'Score' },
                  { key: 'type', label: 'Type' },
                  { key: 'agent', label: 'Agent' },
                ].map((col) => (
                  <th
                    key={col.key}
                    className="pb-3 pr-4 font-medium cursor-pointer hover:text-gray-700 dark:hover:text-gray-200 select-none"
                    onClick={() => toggleSort(col.key)}
                  >
                    <span className="flex items-center gap-1">
                      {col.label}
                      {sortKey === col.key && (
                        <ArrowUpDown className="w-3 h-3" />
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {sorted.map((lead) => {
                const Icon = getLeadIcon(lead.type);
                return (
                  <tr
                    key={lead.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                  >
                    <td className="py-3 pr-4 font-medium text-gray-900 dark:text-white">
                      {lead.name}
                    </td>
                    <td className="py-3 pr-4 text-gray-500">{lead.location}</td>
                    <td className="py-3 pr-4 text-gray-700 dark:text-gray-300 font-medium">
                      {formatCurrency(lead.budget)}
                    </td>
                    <td className="py-3 pr-4 text-gray-500">{lead.income}</td>
                    <td className="py-3 pr-4">
                      <span className="font-bold text-brand-600">
                        {lead.score}
                      </span>
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`${getLeadBadge(lead.type)} inline-flex items-center gap-1`}
                      >
                        <Icon className="w-3 h-3" />
                        {lead.type}
                      </span>
                    </td>
                    <td className="py-3 text-gray-500">{lead.agent}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
