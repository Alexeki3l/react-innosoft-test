import axios from 'axios';

export const BASE_URL = 'https://pruebareactjs.test-class.com/Api/';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

const _state = {
  token: null,
  credentials: null,
  onRefresh: null,
};

export const updateApiState = (updates) => {
  Object.assign(_state, updates);
  if (_state.token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${_state.token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((p) => (error ? p.reject(error) : p.resolve(token)));
  failedQueue = [];
};

// Interceptor request: adjunta Bearer token en cada petición
api.interceptors.request.use(
  (config) => {
    if (_state.token) {
      config.headers['Authorization'] = `Bearer ${_state.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor response: refresco silencioso del token si expira (401)
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;

    if (error.response?.status === 401 && !original._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            original.headers['Authorization'] = `Bearer ${token}`;
            return api(original);
          })
          .catch((err) => Promise.reject(err));
      }

      original._retry = true;
      isRefreshing = true;

      try {
        if (!_state.credentials) throw new Error('no-credentials');

        // Re-login silencioso sin sacar al usuario
        const { data } = await axios.post(
          `${BASE_URL}api/Authenticate/login`,
          _state.credentials,
          { headers: { 'Content-Type': 'application/json' } }
        );

        _state.token = data.token;
        api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
        if (_state.onRefresh) _state.onRefresh(data);

        processQueue(null, data.token);
        original.headers['Authorization'] = `Bearer ${data.token}`;
        return api(original);
      } catch (refreshErr) {
        processQueue(refreshErr, null);
        return Promise.reject(refreshErr);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;
