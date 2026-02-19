import { motion } from 'framer-motion';
import {
  Building2,
  ShieldAlert,
  TrendingUp,
  Users,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  sampleProperties,
  monthlyTrends,
  areaWisePrices,
  formatCurrency,
  getStatusBadge,
} from '../data/mockData';

const stats = [
  {
    label: 'Properties Analyzed',
    value: '2,847',
    change: '+12.5%',
    up: true,
    icon: Building2,
    color: 'from-brand-500 to-brand-600',
  },
  {
    label: 'Avg Risk Score',
    value: '38.4',
    change: '-4.2%',
    up: false,
    icon: ShieldAlert,
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    label: 'Avg ROI %',
    value: '9.2%',
    change: '+1.8%',
    up: true,
    icon: TrendingUp,
    color: 'from-amber-500 to-amber-600',
  },
  {
    label: 'Hot Leads',
    value: '164',
    change: '+23.1%',
    up: true,
    icon: Users,
    color: 'from-violet-500 to-violet-600',
  },
  {
    label: 'Legal Alerts',
    value: '7',
    change: '-2',
    up: false,
    icon: AlertTriangle,
    color: 'from-red-500 to-red-600',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: 'easeOut' },
  }),
};

export default function Dashboard() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Executive Dashboard
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Real-time overview of your property intelligence metrics
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="card flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}
              >
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <span
                className={`flex items-center gap-1 text-xs font-semibold ${
                  stat.up ? 'text-emerald-600' : 'text-red-500'
                }`}
              >
                {stat.up ? (
                  <ArrowUpRight className="w-3.5 h-3.5" />
                ) : (
                  <ArrowDownRight className="w-3.5 h-3.5" />
                )}
                {stat.change}
              </span>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stat.value}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Area-wise Average Price */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
            Area-wise Average Price (₹/sqft)
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={areaWisePrices}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="area"
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: 'none',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  fontSize: '12px',
                }}
                formatter={(val) => [`₹${val.toLocaleString()}`, 'Avg Price']}
              />
              <Bar
                dataKey="avgPrice"
                fill="#6366f1"
                radius={[6, 6, 0, 0]}
                maxBarSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* 12-month Appreciation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card"
        >
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
            12-Month Appreciation Trend (%)
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={monthlyTrends}>
              <defs>
                <linearGradient id="gradAppr" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                unit="%"
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: 'none',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  fontSize: '12px',
                }}
                formatter={(val) => [`${val}%`, 'Appreciation']}
              />
              <Area
                type="monotone"
                dataKey="appreciation"
                stroke="#6366f1"
                strokeWidth={2}
                fill="url(#gradAppr)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Activity Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="card overflow-hidden"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
            Recent Property Analysis
          </h3>
          <button className="text-xs text-brand-600 hover:text-brand-700 font-medium">
            View All →
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                <th className="pb-3 pr-4 font-medium">Property</th>
                <th className="pb-3 pr-4 font-medium">Location</th>
                <th className="pb-3 pr-4 font-medium">Risk Score</th>
                <th className="pb-3 pr-4 font-medium">ROI %</th>
                <th className="pb-3 pr-4 font-medium">Legal Status</th>
                <th className="pb-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {sampleProperties.slice(0, 6).map((p) => (
                <tr
                  key={p.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                >
                  <td className="py-3 pr-4">
                    <span className="font-medium text-gray-900 dark:text-white">
                      {p.name}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-gray-500">{p.location}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            p.risk_score <= 35
                              ? 'bg-emerald-500'
                              : p.risk_score <= 60
                              ? 'bg-amber-500'
                              : 'bg-red-500'
                          }`}
                          style={{ width: `${p.risk_score}%` }}
                        />
                      </div>
                      <span className="text-gray-700 dark:text-gray-300 font-medium">
                        {p.risk_score}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <span className="font-semibold text-emerald-600">
                      {p.roi}%
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className={getStatusBadge(p.legal_status)}>
                      {p.legal_status}
                    </span>
                  </td>
                  <td className="py-3">
                    <button className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                      <Eye className="w-4 h-4 text-gray-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
