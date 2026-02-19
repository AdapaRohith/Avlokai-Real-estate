import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import {
  PieChart,
  IndianRupee,
  Percent,
  Clock,
  TrendingUp,
  Wallet,
  Calculator,
} from 'lucide-react';
import { formatCurrency } from '../data/mockData';

export default function ROIOptimizer() {
  const [form, setForm] = useState({
    downPayment: '',
    loanInterest: '8.5',
    emi: '',
    maintenance: '',
    expectedRent: '',
    appreciation: '6',
  });
  const [result, setResult] = useState(null);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const calculate = () => {
    const dp = parseInt(form.downPayment) || 2000000;
    const interest = parseFloat(form.loanInterest) || 8.5;
    const emi = parseInt(form.emi) || 45000;
    const maint = parseInt(form.maintenance) || 5000;
    const rent = parseInt(form.expectedRent) || 30000;
    const appr = parseFloat(form.appreciation) || 6;

    const monthlyNet = rent - emi - maint;
    const annualNet = monthlyNet * 12;
    const annualROI = ((annualNet / dp) * 100).toFixed(1);
    const breakeven =
      monthlyNet > 0
        ? Math.ceil(dp / (monthlyNet > 0 ? monthlyNet : 1))
        : 'N/A';

    // 10-year wealth projection
    const projection = [];
    let totalWealth = dp;
    for (let y = 0; y <= 10; y++) {
      projection.push({
        year: `Y${y}`,
        wealth: Math.round(totalWealth),
        rental: Math.round(annualNet * y),
      });
      totalWealth = totalWealth * (1 + appr / 100) + annualNet;
    }

    setResult({
      monthlyNet,
      annualROI: parseFloat(annualROI),
      breakeven:
        typeof breakeven === 'number' ? `${Math.round(breakeven / 12)} yrs` : breakeven,
      breakevenMonths: breakeven,
      projection,
    });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          ROI & Rental Optimizer
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Financial modelling for maximum investment returns
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Input Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 card space-y-5"
        >
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Calculator className="w-4 h-4 text-brand-500" /> Financial Inputs
          </h3>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">
                Down Payment (₹)
              </label>
              <div className="relative">
                <IndianRupee className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  className="input-field pl-10"
                  type="number"
                  placeholder="2000000"
                  value={form.downPayment}
                  onChange={(e) => update('downPayment', e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">
                  Loan Interest (%)
                </label>
                <div className="relative">
                  <Percent className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    className="input-field pl-10"
                    type="number"
                    step="0.1"
                    placeholder="8.5"
                    value={form.loanInterest}
                    onChange={(e) => update('loanInterest', e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">
                  Monthly EMI (₹)
                </label>
                <input
                  className="input-field"
                  type="number"
                  placeholder="45000"
                  value={form.emi}
                  onChange={(e) => update('emi', e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">
                  Maintenance (₹/mo)
                </label>
                <input
                  className="input-field"
                  type="number"
                  placeholder="5000"
                  value={form.maintenance}
                  onChange={(e) => update('maintenance', e.target.value)}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">
                  Expected Rent (₹/mo)
                </label>
                <input
                  className="input-field"
                  type="number"
                  placeholder="30000"
                  value={form.expectedRent}
                  onChange={(e) => update('expectedRent', e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">
                Annual Appreciation (%)
              </label>
              <input
                type="range"
                min="1"
                max="15"
                step="0.5"
                value={form.appreciation}
                onChange={(e) => update('appreciation', e.target.value)}
                className="w-full accent-brand-600"
              />
              <div className="flex justify-between text-xs text-gray-400">
                <span>1%</span>
                <span className="font-semibold text-gray-700 dark:text-gray-300">
                  {form.appreciation}%
                </span>
                <span>15%</span>
              </div>
            </div>
          </div>

          <button onClick={calculate} className="btn-primary w-full">
            <PieChart className="w-4 h-4 inline mr-2 -mt-0.5" />
            Calculate ROI
          </button>
        </motion.div>

        {/* Output */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          className="lg:col-span-3 space-y-6"
        >
          {!result ? (
            <div className="card flex flex-col items-center justify-center h-full min-h-[400px] text-center">
              <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
                <PieChart className="w-8 h-8 text-gray-300 dark:text-gray-600" />
              </div>
              <p className="text-gray-400 text-sm">
                Enter financial parameters to generate ROI projections
              </p>
            </div>
          ) : (
            <>
              {/* Result Cards */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  {
                    label: 'Monthly Net Profit',
                    value:
                      result.monthlyNet >= 0
                        ? formatCurrency(result.monthlyNet)
                        : `-${formatCurrency(Math.abs(result.monthlyNet))}`,
                    icon: Wallet,
                    positive: result.monthlyNet >= 0,
                  },
                  {
                    label: 'Annual ROI',
                    value: `${result.annualROI}%`,
                    icon: TrendingUp,
                    positive: result.annualROI > 0,
                  },
                  {
                    label: 'Break-even',
                    value: result.breakeven,
                    icon: Clock,
                    positive: true,
                  },
                ].map((card, i) => (
                  <motion.div
                    key={card.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="card text-center"
                  >
                    <card.icon className="w-5 h-5 mx-auto text-brand-500 mb-2" />
                    <p
                      className={`text-xl font-bold ${
                        card.positive
                          ? 'text-gray-900 dark:text-white'
                          : 'text-red-500'
                      }`}
                    >
                      {card.value}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{card.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* 10-Year Wealth Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="card"
              >
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
                  10-Year Wealth Projection
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={result.projection}>
                    <defs>
                      <linearGradient
                        id="gradWealth"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#6366f1"
                          stopOpacity={0.25}
                        />
                        <stop
                          offset="100%"
                          stopColor="#6366f1"
                          stopOpacity={0}
                        />
                      </linearGradient>
                      <linearGradient
                        id="gradRental"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#10b981"
                          stopOpacity={0.25}
                        />
                        <stop
                          offset="100%"
                          stopColor="#10b981"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis
                      dataKey="year"
                      tick={{ fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => formatCurrency(v)}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '12px',
                        border: 'none',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                        fontSize: '12px',
                      }}
                      formatter={(v) => [formatCurrency(v)]}
                    />
                    <Area
                      type="monotone"
                      dataKey="wealth"
                      name="Total Wealth"
                      stroke="#6366f1"
                      strokeWidth={2}
                      fill="url(#gradWealth)"
                    />
                    <Area
                      type="monotone"
                      dataKey="rental"
                      name="Rental Income"
                      stroke="#10b981"
                      strokeWidth={2}
                      fill="url(#gradRental)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </motion.div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
