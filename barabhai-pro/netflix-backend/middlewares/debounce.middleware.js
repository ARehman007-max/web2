let lastRequestTime = 0;

export const debounceMiddleware = (req, res, next) => {
  const now = Date.now();
  if (now - lastRequestTime < 500) {
    return res.status(429).json({ error: 'Too many requests. Please wait.' });
  }
  lastRequestTime = now;
  next();
};
