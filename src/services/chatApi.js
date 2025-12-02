/**
 * Chat API Service
 * Base URL: https://api.vidar-ai.com
 */

import { createApiCall } from './apiUtils';

const CHAT_API_BASE = 'https://api.vidar-ai.com';
const apiCall = createApiCall(CHAT_API_BASE);

export const chatApi = {
  /**
   * Simple health check
   * GET /health
   */
  async getHealth() {
    return apiCall('/health');
  },

  /**
   * Chat with AI
   * POST /chat
   */
  async chat(question, symbols = []) {
    return apiCall('/chat', {
      method: 'POST',
      body: {
        question,
        symbols: symbols.length > 0 ? symbols : undefined,
      },
    });
  },

  /**
   * Chat with file context
   * POST /chat/mixed
   */
  async chatMixed(question, symbols = []) {
    return apiCall('/chat/mixed', {
      method: 'POST',
      body: {
        question,
        symbols: symbols.length > 0 ? symbols : undefined,
      },
    });
  },

  /**
   * Auto trade from chat
   * POST /auto-trade
   */
  async autoTrade() {
    return apiCall('/auto-trade', {
      method: 'POST',
    });
  },

  /**
   * Preview trade
   * POST /trade/preview
   */
  async previewTrade(symbol, side, riskPips, tpPips) {
    return apiCall('/trade/preview', {
      method: 'POST',
      body: {
        symbol,
        side,
        risk_pips: riskPips,
        tp_pips: tpPips,
      },
    });
  },

  /**
   * Upload files for context
   * POST /context/learn_paths
   */
  async uploadFiles(files) {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    
    return apiCall('/context/learn_paths', {
      method: 'POST',
      body: formData,
      headers: {}, // Let browser set Content-Type for FormData
    });
  },

  /**
   * Save strategy (Chat API version)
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
};

