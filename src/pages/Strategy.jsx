import React, { useState, useEffect } from 'react';
import { Brain, Save, X, Loader2, CheckCircle, XCircle, Eye, Settings } from 'lucide-react';
import { tradingApi } from '../services/tradingApi';

const Strategy = () => {
  const [strategyText, setStrategyText] = useState('');
  const [description, setDescription] = useState('');
  const [strategyStatus, setStrategyStatus] = useState(null);
  const [fullStrategy, setFullStrategy] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [disabling, setDisabling] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showFullStrategy, setShowFullStrategy] = useState(false);

  useEffect(() => {
    fetchStrategyStatus();
  }, []);

  const fetchStrategyStatus = async () => {
    setLoading(true);
    setError(null);
    try {
      const status = await tradingApi.getStrategyStatus();
      setStrategyStatus(status);
      if (status.enabled && status.has_rules) {
        // Optionally load full strategy
      }
    } catch (err) {
      setError(err.message);
      console.error('Strategy status error:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadFullStrategy = async () => {
    setLoading(true);
    setError(null);
    try {
      const strategy = await tradingApi.loadStrategy();
      setFullStrategy(strategy);
      setStrategyText(strategy.raw_text || '');
      setDescription(strategy.description || '');
      setShowFullStrategy(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!strategyText.trim()) {
      setError('Please enter a strategy description');
      return;
    }

    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      const result = await tradingApi.saveStrategy(strategyText, description);
      setSuccess('Strategy saved successfully!');
      setStrategyStatus(result.strategy);
      setFullStrategy(result.strategy);
      // Clear form after successful save
      setTimeout(() => {
        setStrategyText('');
        setDescription('');
        setSuccess(null);
      }, 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDisable = async () => {
    if (!window.confirm('Are you sure you want to disable the custom strategy? The bot will fall back to ML-based signals.')) {
      return;
    }

    setDisabling(true);
    setError(null);
    setSuccess(null);

    try {
      await tradingApi.disableStrategy();
      setSuccess('Strategy disabled. ML-based signals will be used.');
      await fetchStrategyStatus();
      setFullStrategy(null);
      setStrategyText('');
      setDescription('');
    } catch (err) {
      setError(err.message);
    } finally {
      setDisabling(false);
    }
  };

  const exampleStrategies = [
    {
      name: 'RSI Oversold/Overbought',
      text: 'When RSI < 30 and EMA20 > EMA50, buy. When RSI > 70, sell.',
      description: 'RSI and EMA crossover strategy'
    },
    {
      name: 'Trend Following',
      text: 'When price > EMA50 and RSI < 60, buy. When price < EMA50 and RSI > 40, sell.',
      description: 'Trend following with RSI filter'
    },
    {
      name: 'Mean Reversion',
      text: 'When RSI < 25, buy. When RSI > 75, sell. Use 20 pip stop loss and 40 pip take profit.',
      description: 'Mean reversion strategy'
    }
  ];

  return (
    <div className="min-h-screen w-full bg-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            Strategy Management
          </h1>
          <p className="text-gray-400 text-sm">
            Create and manage your custom trading strategies using natural language
          </p>
        </div>

        {/* Current Strategy Status */}
        {strategyStatus && (
          <div className="mb-6 border rounded-lg p-4" style={{ borderColor: 'rgba(0, 184, 230, 0.3)', background: 'rgba(0, 26, 40, 0.5)' }}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Brain size={18} className="text-cyan-400" />
                <h3 className="text-white font-semibold">Current Strategy</h3>
              </div>
              <div className={`px-3 py-1 rounded text-xs font-semibold ${
                strategyStatus.enabled 
                  ? 'bg-green-900/30 text-green-400 border border-green-500/30' 
                  : 'bg-gray-900/30 text-gray-400 border border-gray-500/30'
              }`}>
                {strategyStatus.enabled ? 'Enabled' : 'Disabled'}
              </div>
            </div>
            
            <div className="space-y-2 text-xs">
              {strategyStatus.description && (
                <div>
                  <span className="text-gray-400">Description:</span>
                  <span className="ml-2 text-white">{strategyStatus.description}</span>
                </div>
              )}
              {strategyStatus.rules_count !== undefined && (
                <div>
                  <span className="text-gray-400">Rules:</span>
                  <span className="ml-2 text-white">{strategyStatus.rules_count}</span>
                </div>
              )}
              {strategyStatus.created_at && (
                <div>
                  <span className="text-gray-400">Created:</span>
                  <span className="ml-2 text-white">
                    {new Date(strategyStatus.created_at).toLocaleString()}
                  </span>
                </div>
              )}
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={loadFullStrategy}
                disabled={loading || !strategyStatus.enabled}
                className="px-3 py-1.5 rounded text-xs font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                style={{
                  border: '1px solid rgba(0, 184, 230, 0.4)',
                  color: '#00b8e6',
                  background: 'rgba(0, 184, 230, 0.05)'
                }}
              >
                <Eye size={12} />
                View Full Strategy
              </button>
              {strategyStatus.enabled && (
                <button
                  onClick={handleDisable}
                  disabled={disabling}
                  className="px-3 py-1.5 rounded text-xs font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  style={{
                    border: '1px solid rgba(230, 0, 0, 0.4)',
                    color: '#e60000',
                    background: 'rgba(230, 0, 0, 0.05)'
                  }}
                >
                  {disabling ? <Loader2 size={12} className="animate-spin" /> : <X size={12} />}
                  Disable Strategy
                </button>
              )}
            </div>
          </div>
        )}

        {/* Messages */}
        {error && (
          <div className="mb-4 p-3 rounded text-sm text-red-400 bg-red-900/20 border border-red-500/30">
            <div className="flex items-center gap-2">
              <XCircle size={16} />
              <span>{error}</span>
            </div>
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 rounded text-sm text-green-400 bg-green-900/20 border border-green-500/30">
            <div className="flex items-center gap-2">
              <CheckCircle size={16} />
              <span>{success}</span>
            </div>
          </div>
        )}

        {/* Strategy Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Form */}
          <div className="lg:col-span-2">
            <div className="border rounded-lg p-6" style={{ borderColor: 'rgba(0, 184, 230, 0.3)', background: 'rgba(0, 26, 40, 0.5)' }}>
              <h3 className="text-white font-semibold mb-4">Create New Strategy</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-white text-xs font-medium mb-2">
                    Strategy Description (Optional)
                  </label>
                  <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="e.g., RSI and EMA crossover strategy"
                    className="w-full rounded px-3 py-2 text-white placeholder-gray-600 text-xs focus:outline-none transition-all"
                    style={{
                      background: 'rgba(0, 0, 0, 0.4)',
                      border: '1px solid rgba(0, 184, 230, 0.2)',
                    }}
                  />
                </div>

                <div>
                  <label className="block text-white text-xs font-medium mb-2">
                    Strategy Rules (Natural Language)
                  </label>
                  <textarea
                    value={strategyText}
                    onChange={(e) => setStrategyText(e.target.value)}
                    placeholder="Example: When RSI < 30 and EMA20 > EMA50, buy. When RSI > 70, sell."
                    rows={8}
                    className="w-full rounded px-3 py-2 text-white placeholder-gray-600 text-xs focus:outline-none transition-all resize-none"
                    style={{
                      background: 'rgba(0, 0, 0, 0.4)',
                      border: '1px solid rgba(0, 184, 230, 0.2)',
                    }}
                  />
                  <p className="text-gray-500 text-xs mt-1">
                    Describe your trading rules in natural language. The AI will convert them into executable rules.
                  </p>
                </div>

                <button
                  onClick={handleSave}
                  disabled={saving || !strategyText.trim()}
                  className="w-full py-2.5 px-4 rounded text-xs font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  style={{
                    background: 'linear-gradient(135deg, rgba(0, 26, 40, 1) 0%, rgba(0, 115, 182, 1) 100%)',
                    border: '1px solid rgba(0, 184, 230, 0.4)',
                    color: '#fff',
                    boxShadow: '0 0 15px rgba(0, 115, 182, 0.3)'
                  }}
                >
                  {saving ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Saving Strategy...
                    </>
                  ) : (
                    <>
                      <Save size={14} />
                      Save Strategy
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Examples */}
          <div>
            <div className="border rounded-lg p-4" style={{ borderColor: 'rgba(0, 184, 230, 0.3)', background: 'rgba(0, 26, 40, 0.5)' }}>
              <h4 className="text-white font-semibold text-xs mb-3">Example Strategies</h4>
              <div className="space-y-3">
                {exampleStrategies.map((example, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded border cursor-pointer hover:border-cyan-500/50 transition-all"
                    style={{
                      borderColor: 'rgba(0, 184, 230, 0.2)',
                      background: 'rgba(0, 0, 0, 0.3)'
                    }}
                    onClick={() => {
                      setStrategyText(example.text);
                      setDescription(example.description);
                    }}
                  >
                    <div className="text-white text-xs font-semibold mb-1">{example.name}</div>
                    <div className="text-gray-400 text-xs line-clamp-2">{example.text}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Full Strategy Display */}
            {showFullStrategy && fullStrategy && (
              <div className="mt-4 border rounded-lg p-4" style={{ borderColor: 'rgba(0, 184, 230, 0.3)', background: 'rgba(0, 26, 40, 0.5)' }}>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-white font-semibold text-xs">Full Strategy Details</h4>
                  <button
                    onClick={() => setShowFullStrategy(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <X size={14} />
                  </button>
                </div>
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-gray-400">Raw Text:</span>
                    <p className="text-white mt-1">{fullStrategy.raw_text}</p>
                  </div>
                  {fullStrategy.rules && fullStrategy.rules.length > 0 && (
                    <div>
                      <span className="text-gray-400">Rules:</span>
                      <div className="mt-1 space-y-1">
                        {fullStrategy.rules.map((rule, idx) => (
                          <div key={idx} className="text-gray-300 pl-2 border-l-2 border-cyan-500/30">
                            {rule.condition || `${rule.type}: ${rule.direction} when ${rule.value}`}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Strategy;

