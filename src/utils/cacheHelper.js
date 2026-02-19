const NodeCache = require('node-cache');

// Initialize cache instance
const cache = new NodeCache({ stdTTL: 600, checkperiod: 120 });

/**
 * Get data from cache
 * @param {string} key 
 */
const get = (key) => {
    const value = cache.get(key);
    if (value) {
        console.log(`[CACHE HIT] ${key}`);
        return value;
    }
    return null;
};

/**
 * Set data to cache
 * @param {string} key 
 * @param {any} value 
 * @param {number} ttl (seconds) - optional custom TTL
 */
const set = (key, value, ttl = 600) => {
    cache.set(key, value, ttl);
};

/**
 * Delete specific key
 */
const del = (key) => {
    cache.del(key);
};

/**
 * Flush all cache
 */
const flush = () => {
    cache.flushAll();
};

/**
 * Generate a consistent cache key
 * prefix: 'search_v1', 'job_v1'
 */
const generateKey = (prefix, data) => {
    const suffix = typeof data === 'object' ? JSON.stringify(data) : data;
    return `${prefix}:${suffix}`;
};

module.exports = {
    get,
    set,
    del,
    flush,
    generateKey
};
