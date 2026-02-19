import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileBarChart,
  Download,
  Eye,
  FileText,
  ShieldAlert,
  TrendingUp,
  X,
  Building2,
} from 'lucide-react';

const reports = [
  {
    id: 1,
    title: 'Property Analysis Report',
    subtitle: 'Comprehensive market valuation - Feb 2026',
    icon: Building2,
    color: 'from-brand-500 to-brand-600',
    date: '2026-02-18',
    pages: 24,
  },
  {
    id: 2,
    title: 'Investment Risk Summary',
    subtitle: 'Portfolio risk assessment overview',
    icon: ShieldAlert,
    color: 'from-amber-500 to-amber-600',
    date: '2026-02-16',
    pages: 12,
  },
  {
    id: 3,
    title: 'ROI & Financial Report',
    subtitle: '10-year wealth projection analysis',
    icon: TrendingUp,
    color: 'from-emerald-500 to-emerald-600',
    date: '2026-02-14',
    pages: 18,
  },
  {
    id: 4,
    title: 'Legal Audit Report',
    subtitle: 'Document compliance & risk findings',
    icon: FileText,
    color: 'from-red-500 to-red-600',
    date: '2026-02-12',
    pages: 8,
  },
];

export default function Reports() {
  const [preview, setPreview] = useState(null);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Reports
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Download and preview generated intelligence reports
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {reports.map((report, i) => (
          <motion.div
            key={report.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="card flex flex-col"
          >
            <div className="flex items-start gap-4">
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${report.color} flex items-center justify-center flex-shrink-0`}
              >
                <report.icon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                  {report.title}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  {report.subtitle}
                </p>
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                  <span>{report.date}</span>
                  <span>•</span>
                  <span>{report.pages} pages</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-5 pt-4 border-t border-gray-100 dark:border-gray-800">
              <button
                onClick={() => setPreview(report)}
                className="btn-secondary flex-1 flex items-center justify-center gap-2"
              >
                <Eye className="w-4 h-4" /> Preview
              </button>
              <button className="btn-primary flex-1 flex items-center justify-center gap-2">
                <Download className="w-4 h-4" /> Download
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6"
            onClick={() => setPreview(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${preview.color} flex items-center justify-center`}
                  >
                    <preview.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                      {preview.title}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {preview.date} · {preview.pages} pages
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setPreview(null)}
                  className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="p-6 space-y-4 text-sm text-gray-600 dark:text-gray-400">
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800">
                  <p className="font-semibold text-gray-900 dark:text-white text-base mb-2">
                    Report Preview
                  </p>
                  <p className="leading-relaxed">
                    This report contains a comprehensive analysis of property
                    data, including market valuations, risk assessments, ROI
                    projections, and compliance summaries. The data covers
                    10 properties across 6 major Indian cities.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-brand-50 dark:bg-brand-950/30 text-center">
                    <p className="text-lg font-bold text-brand-600">2,847</p>
                    <p className="text-xs text-gray-500">Properties</p>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-center">
                    <p className="text-lg font-bold text-emerald-600">9.2%</p>
                    <p className="text-xs text-gray-500">Avg ROI</p>
                  </div>
                </div>

                <p className="text-xs text-gray-400 text-center pt-2">
                  Full report available on download. PDF format, {preview.pages}{' '}
                  pages.
                </p>
              </div>

              <div className="p-5 border-t border-gray-100 dark:border-gray-800">
                <button className="btn-primary w-full flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" /> Download Full Report
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
