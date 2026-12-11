export const API_BASE_URL = (process.env.REACT_APP_API_URL || 'http://localhost:3000').replace(/\/$/, '');

let slowRequestListeners = [];
let activeSlowTimers = 0;

export const onSlowRequestChange = (listener) => {
  slowRequestListeners.push(listener);
  return () => {
    slowRequestListeners = slowRequestListeners.filter((fn) => fn !== listener);
  };
};

const notifySlowListeners = (isSlow) => {
  slowRequestListeners.forEach((fn) => fn(isSlow));
};

export const getAuthToken = () => {
  try {
    return localStorage.getItem('hc_token');
  } catch (e) {
    return null;
  }
};

export const apiRequest = async (path, options = {}) => {
  const token = options.token !== undefined ? options.token : getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let triggeredSlow = false;
  const timer = setTimeout(() => {
    triggeredSlow = true;
    activeSlowTimers += 1;
    notifySlowListeners(true);
  }, 3000);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
    });

    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json')
      ? await response.json()
      : await response.text();

    if (!response.ok) {
      const message = (data && (data.error || (Array.isArray(data.errors) && data.errors.join(', '))))
        || `Request failed (${response.status})`;
      throw new Error(message);
    }

    return data;
  } finally {
    clearTimeout(timer);
    if (triggeredSlow) {
      activeSlowTimers = Math.max(0, activeSlowTimers - 1);
      if (activeSlowTimers === 0) {
        notifySlowListeners(false);
      }
    }
  }
};
