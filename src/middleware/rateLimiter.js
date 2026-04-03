const rateLimit = require('express-rate-limit');

const isTestEnv = process.env.NODE_ENV === 'test';

exports.generalLimiter = isTestEnv 
  ? (req, res, next) => next()
  : rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 100,
      message: { success: false, message: 'Too many requests, please try again later' }
    });

exports.authLimiter = isTestEnv
  ? (req, res, next) => next()
  : rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 5,
      message: { success: false, message: 'Too many authentication attempts, please try again later' }
    });
