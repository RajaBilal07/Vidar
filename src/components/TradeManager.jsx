import React, { useState } from 'react';
import { Settings, Loader2, CheckCircle, TrendingUp } from 'lucide-react';
import { tradingApi } from '../services/tradingApi';

const TradeManager = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleManageTrades = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await tradingApi.manageTrades();
      setResult(data);
    } catch (err) {
      setError(err.message);
      console.error('Trade management error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border rounded-lg p-4" style={{ borderColor: 'rgba(0, 184, 230, 0.3)', background: 'rgba(0, 26, 40, 0.5)' }}>
      <div className="flex items-center gap-2 mb-4">
        <Settings size={16} className="text-cyan-400" />
        <h3 className="text-white font-semibold text-sm">Trade Management</h3>
      </div>

      <p className="text-xs text-gray-400 mb-4">
        Apply trade management rules: breakeven, trailing stop, partial close, and time-based closures.
      </p>

      {error && (
        <div className="mb-3 p-2 rounded text-xs text-red-400 bg-red-900/20 border border-red-500/30">
          {error}
        </div>
      )}

      {result && (
        <div className="mb-4 p-3 rounded bg-green-900/20 border border-green-500/30">
          <div className="flex items-center gap-2 mb-2 text-green-400 text-xs font-semibold">
            <CheckCircle size={14} />
            Management Complete
          </div>
          <div className="space-y-1 text-xs text-gray-300">
            <div>Managed: <span className="text-white font-semibold">{result.managed || 0}</span> trades</div>
            {result.breakeven_moved > 0 && (
              <div>Breakeven moved: <span className="text-cyan-400">{result.breakeven_moved}</span></div>
            )}
            {result.trailing_applied > 0 && (
              <div>Trailing stops: <span className="text-cyan-400">{result.trailing_applied}</span></div>
            )}
            {result.partial_closed > 0 && (
              <div>Partial closes: <span className="text-cyan-400">{result.partial_closed}</span></div>
            )}
            {result.time_closed > 0 && (
              <div>Time-based closes: <span className="text-cyan-400">{result.time_closed}</span></div>
            )}
            {result.errors && result.errors.length > 0 && (
              <div className="mt-2 text-red-400">
                Errors: {result.errors.join(', ')}
              </div>
            )}
          </div>
        </div>
      )}

      <button
        onClick={handleManageTrades}
        disabled={loading}
        className="w-full py-2.5 px-4 rounded text-xs font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        style={{
          background: 'linear-gradient(135deg, rgba(0, 26, 40, 1) 0%, rgba(0, 115, 182, 1) 100%)',
          border: '1px solid rgba(0, 184, 230, 0.4)',
          color: '#fff',
          boxShadow: '0 0 15px rgba(0, 115, 182, 0.3)'
        }}
      >
        {loading ? (
          <>
            <Loader2 size={14} className="animate-spin" />
            Managing Trades...
          </>
        ) : (
          <>
            <TrendingUp size={14} />
            Run Trade Management
          </>
        )}
      </button>
    </div>
  );
};

export default TradeManager;

