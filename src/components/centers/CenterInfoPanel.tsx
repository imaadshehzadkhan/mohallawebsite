"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CenterLocation } from "./InteractiveMap";

interface CenterInfoPanelProps {
  center: CenterLocation | null;
  onClose: () => void;
}

const CenterInfoPanel: React.FC<CenterInfoPanelProps> = ({ center, onClose }) => {
  if (!center) return null;

  const MiniChart = ({ data }: { data: { age: string; percentage: number; color: string }[] }) => {
    return (
      <div className="flex flex-wrap gap-3">
        {data.map((segment, index) => (
          <div key={index} className="flex items-center space-x-2 bg-white/50 px-3 py-1 rounded-full">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: segment.color }}
            />
            <span className="text-sm font-medium text-gray-700">{segment.age}</span>
            <span className="text-sm font-bold text-gray-800">{segment.percentage}%</span>
          </div>
        ))}
      </div>
    );
  };

  const ProgressBar = ({ data }: { data: { subject: string; before: number; after: number }[] }) => {
    return (
      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={index} className="bg-white/50 p-3 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-gray-800">{item.subject}</span>
              <span className="text-sm font-bold text-blue-600">{item.after}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                initial={{ width: `${item.before}%` }}
                animate={{ width: `${item.after}%` }}
                transition={{ duration: 1, delay: index * 0.2 }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-600 mt-1">
              <span>Before: {item.before}%</span>
              <span>Improvement: +{item.after - item.before}%</span>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[85vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div>
                  <h2 className="text-2xl font-bold">{center.name}</h2>
                  <p className="text-blue-100 text-sm">{center.dates}</p>
                </div>
                {center.isActive ? (
                  <span className="bg-green-500/20 text-green-100 px-3 py-1 rounded-full text-sm flex items-center">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                    Active
                  </span>
                ) : (
                  <span className="bg-gray-500/20 text-gray-100 px-3 py-1 rounded-full text-sm flex items-center">
                    <span className="w-2 h-2 bg-gray-400 rounded-full mr-2"></span>
                    Past
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="text-blue-50 text-sm mt-3 leading-relaxed">{center.description}</p>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
            
            {/* Key Metrics Row */}
            {center.details.statistics?.keyMetrics && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-3 gap-4"
              >
                {center.details.statistics.keyMetrics.map((metric, index) => (
                  <div key={index} className="text-center p-4 bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl border border-gray-100">
                    <div className="text-3xl mb-2">{metric.icon}</div>
                    <div className="text-2xl font-bold text-gray-800 mb-1">{metric.value}</div>
                    <div className="text-sm text-gray-600 font-medium">{metric.label}</div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Charts Section */}
            {(center.details.statistics?.ageDistribution || center.details.statistics?.sdgProgress) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {/* Age Distribution */}
                {center.details.statistics.ageDistribution && (
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-5 rounded-xl border border-purple-100">
                    <h4 className="font-bold text-gray-800 mb-4 flex items-center">
                      <span className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                      </span>
                      Age Distribution
                    </h4>
                    <MiniChart data={center.details.statistics.ageDistribution} />
                  </div>
                )}

                {/* Learning Progress */}
                {center.details.statistics.sdgProgress && (
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-xl border border-blue-100">
                    <h4 className="font-bold text-gray-800 mb-4 flex items-center">
                      <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </span>
                      Learning Progress
                    </h4>
                    <ProgressBar data={center.details.statistics.sdgProgress} />
                  </div>
                )}
              </motion.div>
            )}

            {/* Content Sections - Vertical Layout */}
            <div className="space-y-6">
              
              {/* Overview Section */}
              {center.details.overview && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-gradient-to-r from-blue-50 to-indigo-50 p-5 rounded-xl border border-blue-100"
                >
                  <h4 className="font-bold text-gray-800 mb-4 flex items-center">
                    <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                    Overview
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {center.details.overview.map((item, index) => (
                      <div key={index} className="flex items-start space-x-3 bg-white/60 p-3 rounded-lg">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span className="text-sm text-gray-700 leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Strategy Section */}
              {center.details.strategy && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-gradient-to-r from-green-50 to-emerald-50 p-5 rounded-xl border border-green-100"
                >
                  <h4 className="font-bold text-gray-800 mb-4 flex items-center">
                    <span className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                    Strategy & Approach
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {center.details.strategy.map((item, index) => (
                      <div key={index} className="flex items-start space-x-3 bg-white/60 p-3 rounded-lg">
                        <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span className="text-sm text-gray-700 leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Highlights Section */}
              {center.details.highlights && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-gradient-to-r from-yellow-50 to-amber-50 p-5 rounded-xl border border-yellow-100"
                >
                  <h4 className="font-bold text-gray-800 mb-4 flex items-center">
                    <span className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
                      <svg className="w-4 h-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                      </svg>
                    </span>
                    Key Highlights
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {center.details.highlights.map((item, index) => (
                      <div key={index} className="flex items-start space-x-3 bg-white/60 p-3 rounded-lg">
                        <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span className="text-sm text-gray-700 leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Challenges Section */}
              {center.details.challenges && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="bg-gradient-to-r from-red-50 to-pink-50 p-5 rounded-xl border border-red-100"
                >
                  <h4 className="font-bold text-gray-800 mb-4 flex items-center">
                    <span className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3">
                      <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                      </svg>
                    </span>
                    Challenges
                  </h4>
                  <div className="space-y-3">
                    {center.details.challenges.map((item, index) => (
                      <div key={index} className="flex items-start space-x-3 bg-white/60 p-3 rounded-lg">
                        <span className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span className="text-sm text-gray-700 leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CenterInfoPanel;
