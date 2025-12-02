import React, { useState, useEffect } from 'react';
import { Play, Square, Clock, Loader2, CheckCircle, XCircle } from 'lucide-react';
import { tradingApi } from '../services/tradingApi';

const SchedulerControl = () => {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchStatus = async () => {
    try {
      setError(null);
      const data = await tradingApi.getSchedulerStatus();
      setStatus(data);
    } catch (err) {
      setError(err.message);
      console.error('Scheduler status error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchStatus();
    const interval = setInterval(fetchStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleStart = async () => {
    setActionLoading(true);
    setError(null);
    try {
      const result = await tradingApi.startScheduler();
      setStatus(result);
      await fetchStatus();
    } catch (err) {
      setError(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleStop = async () => {
    setActionLoading(true);
    setError(null);
    try {
      const result = await tradingApi.stopScheduler();
      setStatus(result);
      await fetchStatus();
    } catch (err) {
      setError(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading && !status) {
    return (
      <div className="border rounded-lg p-4" style={{ borderColor: 'rgba(0, 184, 230, 0.3)', background: 'rgba(0, 26, 40, 0.5)' }}>
        <div className="flex items-center gap-2 text-gray-400">
          <Loader2 size={16} className="animate-spin" />
          <span className="text-sm">Loading scheduler status...</span>
        </div>
      </div>
    );
  }

  const isRunning = status?.running || status?.status === 'started';

  return (
    <div className="border rounded-lg p-4" style={{ borderColor: 'rgba(0, 184, 230, 0.3)', background: 'rgba(0, 26, 40, 0.5)' }}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock size={16} className="text-cyan-400" />
          <h3 className="text-white font-semibold text-sm">Auto Trading Scheduler</h3>
        </div>
        <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-green-400' : 'bg-gray-500'} ${isRunning ? 'animate-pulse' : ''}`}></div>
      </div>

      {error && (
        <div className="mb-3 p-2 rounded text-xs text-red-400 bg-red-900/20 border border-red-500/30">
          {error}
        </div>
      )}

      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-400">Status:</span>
          <span className={isRunning ? 'text-green-400 font-semibold' : 'text-gray-400'}>
            {isRunning ? 'Running' : 'Stopped'}
          </span>
        </div>

        {status?.interval_seconds && (
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-400">Interval:</span>
            <span className="text-white">{status.interval_seconds} seconds</span>
          </div>
        )}

        {status?.thread_alive !== undefined && (
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-400">Thread:</span>
            <span className={status.thread_alive ? 'text-green-400' : 'text-red-400'}>
              {status.thread_alive ? 'Alive' : 'Dead'}
            </span>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <button
            onClick={handleStart}
            disabled={isRunning || actionLoading}
            className="flex-1 py-2 px-3 rounded text-xs font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            style={{
              background: isRunning ? 'rgba(0, 0, 0, 0.3)' : 'linear-gradient(135deg, rgba(0, 26, 40, 1) 0%, rgba(0, 115, 182, 1) 100%)',
              border: '1px solid rgba(0, 184, 230, 0.4)',
              color: '#fff'
            }}
          >
            {actionLoading && isRunning === false ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Play size={14} />
            )}
            Start
          </button>
          <button
            onClick={handleStop}
            disabled={!isRunning || actionLoading}
            className="flex-1 py-2 px-3 rounded text-xs font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            style={{
              background: !isRunning ? 'rgba(0, 0, 0, 0.3)' : 'linear-gradient(135deg, rgba(40, 0, 0, 0.8) 0%, rgba(182, 0, 0, 0.8) 100%)',
              border: '1px solid rgba(230, 0, 0, 0.4)',
              color: '#fff'
            }}
          >
            {actionLoading && isRunning ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Square size={14} />
            )}
            Stop
          </button>
        </div>
      </div>
    </div>
  );
};

export default SchedulerControl;

