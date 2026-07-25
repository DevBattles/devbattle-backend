import rateLimit from 'express-rate-limit';

/**
 * Rate limiter for authentication endpoints (IP-based, stricter)
 */
export const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // 20 attempts per 15 min per IP for auth actions
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts from this IP. Please try again later.',
    error: { details: 'Auth rate limit exceeded' },
  },
  keyGenerator: (req) => req.ip || req.headers['x-forwarded-for'] || 'unknown',
});

/**
 * Rate limiter for public/auth endpoints like signup/login/resend (IP-based)
 */
export const strictAuthRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please slow down.',
    error: { details: 'Strict auth rate limit exceeded' },
  },
  keyGenerator: (req) => req.ip || req.headers['x-forwarded-for'] || 'unknown',
});

/**
 * Rate limiter for authenticated APIs (user/token-based, lower limits)
 */
export const userRateLimit = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 60, // 60 requests per minute per user
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'You are making too many requests. Please slow down.',
    error: { details: 'User rate limit exceeded' },
  },
  keyGenerator: (req) => {
    // Use user ID if authenticated, else IP
    return req.user ? req.user.id : (req.ip || req.headers['x-forwarded-for'] || 'unknown');
  },
});
