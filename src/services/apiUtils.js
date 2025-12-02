/**
 * Common API utilities and error handling
 */

export const handleApiError = async (response) => {
  if (!response.ok) {
    let errorDetail = `API error: ${response.status} ${response.statusText}`;
    try {
      const errorData = await response.json();
      if (errorData.detail) {
        // Handle FastAPI error format
        if (Array.isArray(errorData.detail)) {
          errorDetail = errorData.detail.map(err => err.msg || err.message).join(', ');
        } else {
          errorDetail = errorData.detail;
        }
      } else if (errorData.message) {
        errorDetail = errorData.message;
      }
    } catch (e) {
      // If response is not JSON, use status text
      console.error('Error parsing error response:', e);
    }
    throw new Error(errorDetail);
  }
  return response;
};

export const createApiCall = (baseURL, timeout = 300000) => {
  return async (endpoint, options = {}) => {
    const { method = 'GET', body = null, headers = {}, signal = null } = options;
    
    const config = {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    };

    if (body) {
      if (body instanceof FormData) {
        // Remove Content-Type for FormData (browser will set it with boundary)
        delete config.headers['Content-Type'];
        config.body = body;
      } else {
        config.body = JSON.stringify(body);
      }
    }

    // Create AbortController for timeout if no signal provided
    let controller = null;
    let timeoutId = null;
    
    if (signal) {
      config.signal = signal;
    } else {
      controller = new AbortController();
      timeoutId = setTimeout(() => controller.abort(), timeout);
      config.signal = controller.signal;
    }
    
    try {
      const response = await fetch(`${baseURL}${endpoint}`, config);
      if (timeoutId) clearTimeout(timeoutId);
      await handleApiError(response);
      return await response.json();
    } catch (err) {
      if (timeoutId) clearTimeout(timeoutId);
      if (err.name === 'AbortError') {
        throw new Error('Request timeout: Server took too long to respond');
      }
      if (err.message && err.message.includes('Failed to fetch')) {
        throw new Error(`Network error: Unable to connect to ${baseURL}`);
      }
      throw err;
    }
  };
};

