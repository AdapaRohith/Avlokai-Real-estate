import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldAlert,
  DollarSign,
  Home,
  AlertTriangle,
  TrendingDown,
  Shield,
  CheckCircle,
  XCircle,
} from 'lucide-react';

export default function RiskAnalyzer() {
  const [form, setForm] = useState({
    purchasePrice: '',
    expectedRent: '',
    vacancyRate: '8',
    crimeIndex: '3',
    supplyLevel: 'moderate',
    loanEMI: '',
  });
  const [result, setResult] = useState(null);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const analyze = () => {
    const price = parseInt(form.purchasePrice) || 8000000;
    const rent = parseInt(form.expectedRent) || 25000;
    const vacancy = parseInt(form.vacancyRate) || 8;
    const crime = parseInt(form.crimeIndex) || 3;
    const emi = parseInt(form.loanEMI) || 45000;
    const supply = form.supplyLevel;

    let score = 20;
    score += crime * 5;
    score += vacancy * 1.5;
    if (supply === 'high') score += 15;
    else if (supply === 'moderate') score += 8;
    if (emi > rent) score += 12;
    if (price > 15000000) score += 8;
    score = Math.min(Math.round(score), 100);

    const rentalStability = Math.max(20, 100 - vacancy * 3 - crime * 4);
    const saturation =
      supply === 'high' ? 'High' : supply === 'moderate' ? 'Medium' : 'Low';
    const legalRisk = crime > 5 ? true : false;

    let recommendation = 'Safe';
    let recColor = 'emerald';
    if (score > 60) {
      recommendation = 'High Risk';
      recColor = 'red';
    } else if (score > 35) {
      recommendation = 'Moderate Risk';
      recColor = 'amber';
    }

    setResult({
      score,
      legalRisk,
      saturation,
      rentalStability: Math.round(rentalStability),
      recommendation,
      recColor,
    });
  };

  const riskMeterDeg = result ? (result.score / 100) * 180 : 0;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Investment Risk Analyzer
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Comprehensive risk assessment for property investments
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Input */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 card space-y-5"
        >
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-brand-500" /> Investment
            Parameters
          </h3>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">
                Purchase Price (₹)
              </label>
              <div className="relative">
                <DollarSign className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  className="input-field pl-10"
                  type="number"
                  placeholder="8000000"
                  value={form.purchasePrice}
                  onChange={(e) => update('purchasePrice', e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">
                  Expected Rent (₹/mo)
                </label>
                <input
                  className="input-field"
                  type="number"
                  placeholder="25000"
                  value={form.expectedRent}
                  onChange={(e) => update('expectedRent', e.target.value)}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">
                  Loan EMI (₹/mo)
                </label>
                <input
                  className="input-field"
                  type="number"
                  placeholder="45000"
                  value={form.loanEMI}
                  onChange={(e) => update('loanEMI', e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">
                Vacancy Rate (%)
              </label>
              <input
                type="range"
                min="0"
                max="30"
                value={form.vacancyRate}
                onChange={(e) => update('vacancyRate', e.target.value)}
                className="w-full accent-brand-600"
              />
              <div className="flex justify-between text-xs text-gray-400">
                <span>0%</span>
                <span className="font-semibold text-gray-700 dark:text-gray-300">
                  {form.vacancyRate}%
                </span>
                <span>30%</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">
                Crime Index (1-10)
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={form.crimeIndex}
                onChange={(e) => update('crimeIndex', e.target.value)}
                className="w-full accent-brand-600"
              />
              <div className="flex justify-between text-xs text-gray-400">
                <span>Low</span>
                <span className="font-semibold text-gray-700 dark:text-gray-300">
                  {form.crimeIndex}
                </span>
                <span>High</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">
                Market Supply Level
              </label>
              <div className="flex gap-2">
                {['low', 'moderate', 'high'].map((v) => (
                  <button
                    key={v}
                    onClick={() => update('supplyLevel', v)}
                    className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-all capitalize ${
                      form.supplyLevel === v
                        ? 'bg-brand-50 dark:bg-brand-950/40 border-brand-300 dark:border-brand-700 text-brand-700 dark:text-brand-400'
                        : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-500'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button onClick={analyze} className="btn-primary w-full">
            <ShieldAlert className="w-4 h-4 inline mr-2 -mt-0.5" />
            Analyze Risk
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
                <ShieldAlert className="w-8 h-8 text-gray-300 dark:text-gray-600" />
              </div>
              <p className="text-gray-400 text-sm">
                Enter investment parameters to generate a comprehensive risk analysis
              </p>
            </div>
          ) : (
            <>
              {/* Risk Meter */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="card flex flex-col items-center"
              >
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-6">
                  Overall Risk Score
                </h3>
                {/* Circular Meter */}
                <div className="relative w-48 h-24 mb-4">
                  <svg
                    viewBox="0 0 200 100"
                    className="w-full h-full"
                  >
                    {/* Background arc */}
                    <path
                      d="M 20 95 A 80 80 0 0 1 180 95"
                      fill="none"
                      stroke="currentColor"
                      className="text-gray-200 dark:text-gray-700"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    {/* Colored arc */}
                    <motion.path
                      d="M 20 95 A 80 80 0 0 1 180 95"
                      fill="none"
                      stroke={
                        result.score <= 35
                          ? '#10b981'
                          : result.score <= 60
                          ? '#f59e0b'
                          : '#ef4444'
                      }
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray="251"
                      initial={{ strokeDashoffset: 251 }}
                      animate={{
                        strokeDashoffset:
                          251 - (result.score / 100) * 251,
                      }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-end pb-0">
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className={`text-4xl font-bold ${
                        result.score <= 35
                          ? 'text-emerald-500'
                          : result.score <= 60
                          ? 'text-amber-500'
                          : 'text-red-500'
                      }`}
                    >
                      {result.score}
                    </motion.span>
                    <span className="text-xs text-gray-400">/100</span>
                  </div>
                </div>

                {/* Recommendation Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className={`mt-2 px-6 py-2.5 rounded-full text-sm font-bold ${
                    result.recColor === 'emerald'
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400'
                      : result.recColor === 'amber'
                      ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400'
                      : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400'
                  }`}
                >
                  {result.recColor === 'emerald' ? (
                    <CheckCircle className="w-4 h-4 inline mr-1.5 -mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 inline mr-1.5 -mt-0.5" />
                  )}
                  {result.recommendation}
                </motion.div>
              </motion.div>

              {/* Detail Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  {
                    label: 'Risk Score',
                    value: result.score,
                    sub: '/100',
                    icon: ShieldAlert,
                  },
                  {
                    label: 'Legal Risk',
                    value: result.legalRisk ? 'Flagged' : 'Clear',
                    icon: result.legalRisk ? XCircle : Shield,
                    flagged: result.legalRisk,
                  },
                  {
                    label: 'Saturation',
                    value: result.saturation,
                    icon: TrendingDown,
                  },
                  {
                    label: 'Rental Stability',
                    value: `${result.rentalStability}%`,
                    icon: Home,
                  },
                ].map((card, i) => (
                  <motion.div
                    key={card.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.08 }}
                    className="card text-center"
                  >
                    <card.icon
                      className={`w-5 h-5 mx-auto mb-2 ${
                        card.flagged ? 'text-red-500' : 'text-brand-500'
                      }`}
                    />
                    <p className="text-xl font-bold text-gray-900 dark:text-white">
                      {card.value}
                      {card.sub && (
                        <span className="text-sm text-gray-400">
                          {card.sub}
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{card.label}</p>
                  </motion.div>
                ))}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
