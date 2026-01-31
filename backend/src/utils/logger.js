const getLogLevel = () => {
  return process.env.LOG_LEVEL || 'info';
};

const log = {
  error: (message, data) => {
    console.error(`❌ [ERROR] ${message}`, data || '');
  },
  warn: (message, data) => {
    console.warn(`⚠️  [WARN] ${message}`, data || '');
  },
  info: (message, data) => {
    if (getLogLevel() !== 'error' && getLogLevel() !== 'warn') {
      console.log(`ℹ️  [INFO] ${message}`, data || '');
    }
  },
  debug: (message, data) => {
    if (getLogLevel() === 'debug') {
      console.log(`🔍 [DEBUG] ${message}`, data || '');
    }
  }
};

export default log;
