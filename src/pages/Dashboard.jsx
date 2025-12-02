import React, { useState, useEffect } from 'react';
import { Activity, TrendingUp, Clock, Settings, RefreshCw, Loader2 } from 'lucide-react';
import HealthStatus from '../components/HealthStatus';
import SchedulerControl from '../components/SchedulerControl';
import TradeManager from '../components/TradeManager';
import { tradingApi } from '../services/tradingApi';

const Dashboard = () => {
  const [signals, setSignals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  const fetchSignals = async () => {
    try {
      setError(null);
      const data = await tradingApi.getSignals(10);
      setSignals(data.items || []);
      setLastUpdate(new Date());
    } catch (err) {
      setError(err.message);
      console.error('Signals fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSignals();
    const interval = setInterval(fetchSignals, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const getSignalColor = (signal) => {
    if (signal === 'BUY') return 'text-green-400';
    if (signal === 'SELL') return 'text-red-400';
    return 'text-gray-400';
  };

  const getSignalBgColor = (signal) => {
    if (signal === 'BUY') return 'bg-green-900/20 border-green-500/30';
    if (signal === 'SELL') return 'bg-red-900/20 border-red-500/30';
    return 'bg-gray-900/20 border-gray-500/30';
  };

  return (
    <div className="min-h-screen w-full bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-10">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Trading Dashboard
              </h1>
              <p className="text-gray-400 text-sm">
                Monitor system status, signals, and manage your trading operations
              </p>
            </div>
            <button
              onClick={fetchSignals}
              disabled={loading}
              className="px-4 py-2 rounded text-xs font-medium transition-all disabled:opacity-50 flex items-center gap-2"
              style={{
                border: '1px solid rgba(0, 184, 230, 0.4)',
                color: '#00b8e6',
                background: 'rgba(0, 184, 230, 0.05)'
              }}
            >
              {loading ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <RefreshCw size={14} />
              )}
              Refresh
            </button>
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Status & Controls */}
          <div className="space-y-6">
            <HealthStatus refreshInterval={5000} />
            <SchedulerControl />
            <TradeManager />
          </div>

          {/* Middle & Right Columns - Signals */}
          <div className="lg:col-span-2">
            <div className="border rounded-lg p-6" style={{ borderColor: 'rgba(0, 184, 230, 0.3)', background: 'rgba(0, 26, 40, 0.5)' }}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp size={18} className="text-cyan-400" />
                  <h3 className="text-white font-semibold">Recent Trading Signals</h3>
                </div>
                {lastUpdate && (
                  <span className="text-xs text-gray-500">
                    Updated: {lastUpdate.toLocaleTimeString()}
                  </span>
                )}
              </div>

              {error && (
                <div className="mb-4 p-3 rounded text-sm text-red-400 bg-red-900/20 border border-red-500/30">
                  {error}
                </div>
              )}

              {loading && signals.length === 0 ? (
                <div className="flex items-center justify-center py-12">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Loader2 size={20} className="animate-spin" />
                    <span>Loading signals...</span>
                  </div>
                </div>
              ) : signals.length === 0 ? (
                <div className="text-center py-12 text-gray-500 text-sm">
                  No signals available
                </div>
              ) : (
                <div className="space-y-3">
                  {signals.map((signal, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-lg border ${getSignalBgColor(signal.signal)}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`text-lg font-bold ${getSignalColor(signal.signal)}`}>
                            {signal.symbol}
                          </div>
                          <div className={`px-3 py-1 rounded text-xs font-semibold ${getSignalColor(signal.signal)} border ${getSignalBgColor(signal.signal)}`}>
                            {signal.signal}
                          </div>
                        </div>
                        <div className="text-xs text-gray-400">
                          {signal.timestamp}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                        <div>
                          <span className="text-gray-400">Confidence:</span>
                          <div className="mt-1">
                            <div className="flex items-center gap-2">
                              <div className="flex-1 bg-gray-800 rounded-full h-2">
                                <div
                                  className={`h-2 rounded-full transition-all ${
                                    signal.confidence > 70 ? 'bg-green-500' :
                                    signal.confidence > 50 ? 'bg-yellow-500' : 'bg-red-500'
                                  }`}
                                  style={{ width: `${signal.confidence}%` }}
                                ></div>
                              </div>
                              <span className="text-white font-semibold">{signal.confidence}%</span>
                            </div>
                          </div>
                        </div>

                        {signal.rsi !== undefined && (
                          <div>
                            <span className="text-gray-400">RSI:</span>
                            <div className="text-white font-semibold mt-1">{signal.rsi.toFixed(1)}</div>
                          </div>
                        )}

                        {signal.ema_fast !== undefined && (
                          <div>
                            <span className="text-gray-400">EMA Fast:</span>
                            <div className="text-white font-semibold mt-1">{signal.ema_fast.toFixed(4)}</div>
                          </div>
                        )}

                        {signal.ema_slow !== undefined && (
                          <div>
                            <span className="text-gray-400">EMA Slow:</span>
                            <div className="text-white font-semibold mt-1">{signal.ema_slow.toFixed(4)}</div>
                          </div>
                        )}
                      </div>

                      {signal.source && (
                        <div className="mt-2 text-xs">
                          <span className="text-gray-400">Source:</span>
                          <span className="ml-2 text-cyan-400">{signal.source.toUpperCase()}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

