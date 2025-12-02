/**
 * Trading API Service
 * Base URL: https://vidar-ai.com
 */

import { createApiCall } from './apiUtils';

const TRADING_API_BASE = 'https://vidar-ai.com';
const apiCall = createApiCall(TRADING_API_BASE);

export const tradingApi = {
  /**
   * Detailed health check
   * GET /health
   */
  async getHealth() {
    return apiCall('/health');
  },

  /**
   * Run trading cycle
   * POST /run-cycle?auto_trade=true
   */
  async runCycle(autoTrade = true) {
    return apiCall(`/run-cycle?auto_trade=${autoTrade}`, {
      method: 'POST',
    });
  },

  /**
   * Get signals
   * GET /signals?limit=20
   */
  async getSignals(limit = 20) {
    const clampedLimit = Math.max(1, Math.min(500, limit));
    return apiCall(`/signals?limit=${clampedLimit}`);
  },

  /**
   * Save strategy
   * POST /strategy/save
   */
  async saveStrategy(strategyText, description) {
    return apiCall('/strategy/save', {
      method: 'POST',
      body: {
        strategy_text: strategyText,
        description,
      },
    });
  },

  /**
   * Disable strategy
   * POST /strategy/disable
   */
  async disableStrategy() {
    return apiCall('/strategy/disable', {
      method: 'POST',
    });
  },

  /**
   * Get strategy status
   * GET /strategy/status
   */
  async getStrategyStatus() {
    return apiCall('/strategy/status');
  },

  /**
   * Load full strategy
   * GET /strategy/load
   */
  async loadStrategy() {
    return apiCall('/strategy/load');
  },

  /**
   * Start scheduler
   * POST /scheduler/start
   */
  async startScheduler() {
    return apiCall('/scheduler/start', {
      method: 'POST',
    });
  },

  /**
   * Stop scheduler
   * POST /scheduler/stop
   */
  async stopScheduler() {
    return apiCall('/scheduler/stop', {
      method: 'POST',
    });
  },

  /**
   * Get scheduler status
   * GET /scheduler/status
   */
  async getSchedulerStatus() {
    return apiCall('/scheduler/status');
  },

  /**
   * Manage trades (breakeven, trailing stop, etc.)
   * POST /trades/manage
   */
  async manageTrades() {
    return apiCall('/trades/manage', {
      method: 'POST',
    });
  },
};

