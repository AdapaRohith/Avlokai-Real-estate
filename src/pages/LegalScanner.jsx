import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileSearch,
  Upload,
  FileText,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Shield,
  Eye,
  Loader2,
} from 'lucide-react';

const mockResults = {
  documentType: 'Sale Deed Agreement',
  missingClauses: [
    'Force Majeure Clause',
    'Dispute Resolution Mechanism',
    'Property Tax Liability Clause',
  ],
  riskyKeywords: [
    { word: 'irrevocable', severity: 'high', context: '...grants irrevocable power of attorney...' },
    { word: 'as-is condition', severity: 'medium', context: '...property sold in as-is condition without warranty...' },
    { word: 'undivided share', severity: 'low', context: '...entitles buyer to undivided share of common areas...' },
    { word: 'encumbrance', severity: 'high', context: '...free from all encumbrance except existing mortgage...' },
  ],
  complianceScore: 72,
  riskLevel: 'Moderate',
  summary:
    'The document is a standard Sale Deed with moderate compliance. Three critical clauses are missing that could expose the buyer to risk. Two high-severity keywords were detected that require legal review. The document references an existing mortgage on the property which needs immediate verification before proceeding.',
};

export default function LegalScanner() {
  const [file, setFile] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer?.files?.[0] || e.target?.files?.[0];
    if (f) {
      setFile(f);
      setResult(null);
    }
  }, []);

  const scan = () => {
    setScanning(true);
    setResult(null);
    // Simulated processing
    setTimeout(() => {
      setScanning(false);
      setResult(mockResults);
    }, 2200);
  };

  const getSeverityColor = (s) => {
    if (s === 'high') return 'text-red-600 bg-red-50 dark:bg-red-900/30 dark:text-red-400';
    if (s === 'medium') return 'text-amber-600 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-400';
    return 'text-blue-600 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-400';
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Legal Document Scanner
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          AI-powered legal risk analysis for property documents
        </p>
      </div>

      {/* Upload Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all ${
            dragOver
              ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/20'
              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
          }`}
        >
          <Upload className="w-10 h-10 mx-auto text-gray-300 dark:text-gray-600 mb-3" />
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            Drag & drop your PDF here, or{' '}
            <label className="text-brand-600 hover:text-brand-700 cursor-pointer font-medium">
              browse
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    setFile(e.target.files[0]);
                    setResult(null);
                  }
                }}
              />
            </label>
          </p>
          <p className="text-xs text-gray-400">
            Supports PDF, DOC, DOCX — Max 20MB
          </p>
        </div>

        {/* File Selected */}
        {file && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800"
          >
            <FileText className="w-8 h-8 text-brand-500" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {file.name}
              </p>
              <p className="text-xs text-gray-500">
                {(file.size / 1024).toFixed(1)} KB
              </p>
            </div>
            <button
              onClick={scan}
              disabled={scanning}
              className="btn-primary flex items-center gap-2"
            >
              {scanning ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Scanning...
                </>
              ) : (
                <>
                  <FileSearch className="w-4 h-4" /> Scan Document
                </>
              )}
            </button>
          </motion.div>
        )}

        {/* Progress Bar */}
        {scanning && (
          <div className="mt-4">
            <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-brand-600 rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2, ease: 'linear' }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Analyzing document structure, clauses, and compliance...
            </p>
          </div>
        )}
      </motion.div>

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Top Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: 'Document Type',
                  value: result.documentType,
                  icon: FileText,
                  color: 'text-brand-500',
                },
                {
                  label: 'Missing Clauses',
                  value: result.missingClauses.length,
                  icon: AlertTriangle,
                  color: 'text-amber-500',
                },
                {
                  label: 'Compliance Score',
                  value: `${result.complianceScore}%`,
                  icon: Shield,
                  color: 'text-emerald-500',
                },
                {
                  label: 'Risk Level',
                  value: result.riskLevel,
                  icon:
                    result.riskLevel === 'Safe'
                      ? CheckCircle
                      : result.riskLevel === 'High Risk'
                      ? XCircle
                      : AlertTriangle,
                  color:
                    result.riskLevel === 'Safe'
                      ? 'text-emerald-500'
                      : result.riskLevel === 'High Risk'
                      ? 'text-red-500'
                      : 'text-amber-500',
                },
              ].map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="card text-center"
                >
                  <card.icon className={`w-5 h-5 mx-auto mb-2 ${card.color}`} />
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {card.value}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">{card.label}</p>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Missing Clauses */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="card"
              >
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500" /> Missing
                  Clauses
                </h3>
                <ul className="space-y-2">
                  {result.missingClauses.map((clause, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 text-sm"
                    >
                      <XCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                      <span className="text-amber-800 dark:text-amber-300">
                        {clause}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Risky Keywords */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="card"
              >
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-red-500" /> Risky Keywords
                  Detected
                </h3>
                <div className="space-y-3">
                  {result.riskyKeywords.map((kw, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl border border-gray-100 dark:border-gray-800"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`px-2 py-0.5 text-xs font-bold rounded-md uppercase ${getSeverityColor(
                            kw.severity
                          )}`}
                        >
                          {kw.severity}
                        </span>
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">
                          "{kw.word}"
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 italic">
                        {kw.context}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="card"
            >
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                <Shield className="w-4 h-4 text-brand-500" /> Analysis Summary
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {result.summary}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
