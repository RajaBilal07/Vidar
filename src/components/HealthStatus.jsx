import React, { useState, useEffect } from 'react';
import { Activity, CheckCircle, XCircle, Clock, TrendingUp, Settings } from 'lucide-react';
import { tradingApi } from '../services/tradingApi';

const HealthStatus = ({ refreshInterval = 5000 }) => {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchHealth = async () => {
    try {
      setError(null);
      const data = await tradingApi.getHealth();
      setHealth(data);
    } catch (err) {
      setError(err.message);
      console.error('Health check error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHealth();
    const interval = setInterval(fetchHealth, refreshInterval);
    return () => clearInterval(interval);
  }, [refreshInterval]);

  if (loading && !health) {
    return (
      <div className="border rounded-lg p-4" style={{ borderColor: 'rgba(0, 184, 230, 0.3)', background: 'rgba(0, 26, 40, 0.5)' }}>
        <div className="flex items-center gap-2 text-gray-400">
          <Activity size={16} className="animate-pulse" />
          <span className="text-sm">Loading system status...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="border rounded-lg p-4 border-red-500/30 bg-red-900/20">
        <div className="flex items-center gap-2 text-red-400">
          <XCircle size={16} />
          <span className="text-sm">Error: {error}</span>
        </div>
      </div>
    );
  }

  if (!health) return null;

  const { status, scheduler, strategy, mt5, pairs_supported, timestamp } = health;

  return (
    <div className="space-y-3">
      {/* Overall Status */}
      <div className="border rounded-lg p-4" style={{ borderColor: 'rgba(0, 184, 230, 0.3)', background: 'rgba(0, 26, 40, 0.5)' }}>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white font-semibold text-sm">System Status</h3>
          <div className={`w-3 h-3 rounded-full ${status === 'ok' ? 'bg-green-500' : 'bg-red-500'} animate-pulse`}></div>
        </div>
        
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <span className="text-gray-400">Status:</span>
            <span className={`ml-2 font-semibold ${status === 'ok' ? 'text-green-400' : 'text-red-400'}`}>
              {status === 'ok' ? 'OK' : 'ERROR'}
            </span>
          </div>
          <div>
            <span className="text-gray-400">Pairs Supported:</span>
            <span className="ml-2 text-white font-semibold">{pairs_supported || 'N/A'}</span>
          </div>
        </div>
      </div>

      {/* MT5 Connection */}
      <div className="border rounded-lg p-4" style={{ borderColor: 'rgba(0, 184, 230, 0.3)', background: 'rgba(0, 26, 40, 0.5)' }}>
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp size={14} className="text-cyan-400" />
          <h4 className="text-white font-semibold text-xs">MT5 Connection</h4>
        </div>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            {mt5?.connected ? (
              <CheckCircle size={12} className="text-green-400" />
            ) : (
              <XCircle size={12} className="text-red-400" />
            )}
            <span className={mt5?.connected ? 'text-green-400' : 'text-red-400'}>
              {mt5?.connected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
          {mt5?.account && (
            <div className="text-gray-400 ml-4">
              Account: {mt5.account} @ {mt5.server}
            </div>
          )}
        </div>
      </div>

      {/* Scheduler Status */}
      {scheduler && (
        <div className="border rounded-lg p-4" style={{ borderColor: 'rgba(0, 184, 230, 0.3)', background: 'rgba(0, 26, 40, 0.5)' }}>
          <div className="flex items-center gap-2 mb-2">
            <Clock size={14} className="text-cyan-400" />
            <h4 className="text-white font-semibold text-xs">Scheduler</h4>
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${scheduler.running ? 'bg-green-400' : 'bg-gray-500'} ${scheduler.running ? 'animate-pulse' : ''}`}></div>
              <span className={scheduler.running ? 'text-green-400' : 'text-gray-400'}>
                {scheduler.running ? 'Running' : 'Stopped'}
              </span>
            </div>
            {scheduler.interval_seconds && (
              <div className="text-gray-400 ml-4">
                Interval: {scheduler.interval_seconds}s
              </div>
            )}
            {scheduler.thread_alive !== undefined && (
              <div className="text-gray-400 ml-4">
                Thread: {scheduler.thread_alive ? 'Alive' : 'Dead'}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Strategy Status */}
      {strategy && (
        <div className="border rounded-lg p-4" style={{ borderColor: 'rgba(0, 184, 230, 0.3)', background: 'rgba(0, 26, 40, 0.5)' }}>
          <div className="flex items-center gap-2 mb-2">
            <Settings size={14} className="text-cyan-400" />
            <h4 className="text-white font-semibold text-xs">Strategy</h4>
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              {strategy.enabled ? (
                <CheckCircle size={12} className="text-green-400" />
              ) : (
                <XCircle size={12} className="text-gray-400" />
              )}
              <span className={strategy.enabled ? 'text-green-400' : 'text-gray-400'}>
                {strategy.enabled ? 'Enabled' : 'Disabled'}
              </span>
            </div>
            {strategy.has_rules && (
              <div className="text-gray-400 ml-4">
                Rules: {strategy.rules_count || 'N/A'} active
              </div>
            )}
            {strategy.description && (
              <div className="text-gray-400 ml-4 text-xs truncate" title={strategy.description}>
                {strategy.description}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Timestamp */}
      {timestamp && (
        <div className="text-xs text-gray-500 text-center">
          Last updated: {new Date(timestamp).toLocaleString()}
        </div>
      )}
    </div>
  );
};

export default HealthStatus;

