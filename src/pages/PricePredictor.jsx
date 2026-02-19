import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import {
  TrendingUp,
  MapPin,
  Home,
  Ruler,
  Calendar,
  TrainFront,
  CheckCircle2,
  Gauge,
} from 'lucide-react';
import { formatCurrency } from '../data/mockData';

const amenitiesList = [
  'Swimming Pool',
  'Gym',
  'Clubhouse',
  'Park',
  'Security',
  'Power Backup',
  'Parking',
  'Lift',
];

export default function PricePredictor() {
  const [form, setForm] = useState({
    location: '',
    sqft: '',
    bedrooms: '2',
    bathrooms: '2',
    yearBuilt: '2022',
    nearbyMetro: 'yes',
    amenities: ['Security', 'Parking', 'Lift'],
  });
  const [result, setResult] = useState(null);

  const handleChange = (key, val) =>
    setForm((f) => ({ ...f, [key]: val }));

  const toggleAmenity = (a) =>
    setForm((f) => ({
      ...f,
      amenities: f.amenities.includes(a)
        ? f.amenities.filter((x) => x !== a)
        : [...f.amenities, a],
    }));

  const predict = () => {
    const sqft = parseInt(form.sqft) || 1500;
    const base = sqft * 5200;
    const metroBonus = form.nearbyMetro === 'yes' ? base * 0.08 : 0;
    const amenityBonus = form.amenities.length * base * 0.012;
    const bedroomFactor = (parseInt(form.bedrooms) || 2) * 0.04;
    const estimated = Math.round(base + metroBonus + amenityBonus + base * bedroomFactor);

    const projections = [];
    for (let y = 0; y <= 5; y++) {
      projections.push({
        year: `Year ${y}`,
        value: Math.round(estimated * Math.pow(1.065, y)),
      });
    }

    setResult({
      estimated,
      pricePerSqft: Math.round(estimated / sqft),
      growth3y: '+19.6%',
      confidence: 87,
      appreciation: 6.5,
      projections,
    });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Price Predictor
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          AI-powered property valuation engine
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
            <Home className="w-4 h-4 text-brand-500" /> Property Details
          </h3>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">
                Location
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  className="input-field pl-10"
                  placeholder="e.g., Hyderabad - Gachibowli"
                  value={form.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">
                  Sq. ft
                </label>
                <div className="relative">
                  <Ruler className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    className="input-field pl-10"
                    type="number"
                    placeholder="1500"
                    value={form.sqft}
                    onChange={(e) => handleChange('sqft', e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">
                  Year Built
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    className="input-field pl-10"
                    type="number"
                    placeholder="2022"
                    value={form.yearBuilt}
                    onChange={(e) => handleChange('yearBuilt', e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">
                  Bedrooms
                </label>
                <select
                  className="input-field"
                  value={form.bedrooms}
                  onChange={(e) => handleChange('bedrooms', e.target.value)}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} BHK
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">
                  Bathrooms
                </label>
                <select
                  className="input-field"
                  value={form.bathrooms}
                  onChange={(e) => handleChange('bathrooms', e.target.value)}
                >
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">
                Nearby Metro
              </label>
              <div className="flex gap-3">
                {['yes', 'no'].map((v) => (
                  <button
                    key={v}
                    className={`flex-1 py-2 rounded-xl text-sm font-medium border transition-all ${
                      form.nearbyMetro === v
                        ? 'bg-brand-50 dark:bg-brand-950/40 border-brand-300 dark:border-brand-700 text-brand-700 dark:text-brand-400'
                        : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-500'
                    }`}
                    onClick={() => handleChange('nearbyMetro', v)}
                  >
                    <TrainFront className="w-4 h-4 inline mr-1.5 -mt-0.5" />
                    {v === 'yes' ? 'Yes' : 'No'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-gray-500 mb-2 block">
                Amenities
              </label>
              <div className="flex flex-wrap gap-2">
                {amenitiesList.map((a) => (
                  <button
                    key={a}
                    onClick={() => toggleAmenity(a)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                      form.amenities.includes(a)
                        ? 'bg-brand-50 dark:bg-brand-950/40 border-brand-300 dark:border-brand-700 text-brand-700 dark:text-brand-400'
                        : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-500'
                    }`}
                  >
                    {form.amenities.includes(a) && (
                      <CheckCircle2 className="w-3 h-3 inline mr-1 -mt-0.5" />
                    )}
                    {a}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button onClick={predict} className="btn-primary w-full mt-2">
            <TrendingUp className="w-4 h-4 inline mr-2 -mt-0.5" />
            Predict Market Value
          </button>
        </motion.div>

        {/* Output Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          className="lg:col-span-3 space-y-6"
        >
          {!result ? (
            <div className="card flex flex-col items-center justify-center h-full min-h-[400px] text-center">
              <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
                <TrendingUp className="w-8 h-8 text-gray-300 dark:text-gray-600" />
              </div>
              <p className="text-gray-400 text-sm">
                Fill in the property details and click{' '}
                <span className="font-semibold">Predict</span> to see the
                AI-powered valuation
              </p>
            </div>
          ) : (
            <>
              {/* Result Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  {
                    label: 'Estimated Value',
                    value: formatCurrency(result.estimated),
                    icon: Home,
                  },
                  {
                    label: 'Price / sqft',
                    value: `₹${result.pricePerSqft.toLocaleString()}`,
                    icon: Ruler,
                  },
                  {
                    label: '3-Year Growth',
                    value: result.growth3y,
                    icon: TrendingUp,
                  },
                  {
                    label: 'Confidence',
                    value: `${result.confidence}%`,
                    icon: Gauge,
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
                    <p className="text-xl font-bold text-gray-900 dark:text-white">
                      {card.value}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{card.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Projection Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="card"
              >
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
                  5-Year Price Projection
                </h3>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={result.projections}>
                    <defs>
                      <linearGradient
                        id="gradProj"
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
                      formatter={(v) => [formatCurrency(v), 'Projected Value']}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#6366f1"
                      strokeWidth={2.5}
                      fill="url(#gradProj)"
                      dot={{ fill: '#6366f1', r: 4 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </motion.div>

              {/* Area Appreciation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="card"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      Area Appreciation Index
                    </p>
                    <p className="text-xs text-gray-500">
                      Annual appreciation rate for this micro-market
                    </p>
                  </div>
                  <span className="ml-auto text-2xl font-bold text-emerald-600">
                    {result.appreciation}%
                  </span>
                </div>
              </motion.div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
