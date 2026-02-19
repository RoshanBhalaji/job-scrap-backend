const { scrapeLinkedIn, getJobDetails } = require('../services/scraperService');
const Cache = require('../utils/cacheHelper');

// Helper: Standard Success Response
const successResponse = (res, data) => res.json({ success: true, data });

// Helper: Standard Error Response
const errorResponse = (res, status, message) => res.status(status).json({
    success: false,
    error: {
        code: status,
        message: message
    }
});

/**
 * GET Search Handler with Helper Cache
 */
exports.searchJobsGet = async (req, res) => {
    try {
        const {
            searchTerm,
            location,
            resultsWanted,
            isRemote,
            jobType,
            fetchDescription,
            hoursOld
        } = req.query;

        if (!searchTerm) {
            return errorResponse(res, 400, 'searchTerm is required');
        }

        const options = {
            searchTerm,
            location,
            resultsWanted: parseInt(resultsWanted) || 25,
            isRemote: isRemote === 'true',
            jobType,
            jobLevel: req.query.jobLevel, // New Parameter
            hoursOld: parseInt(hoursOld) || null,
            fetchDescription: fetchDescription === 'true'
        };

        const cacheKey = Cache.generateKey('search_v1', options);
        // USE HELPERcache
        const cachedData = Cache.get(cacheKey);

        if (cachedData) {
            return successResponse(res, cachedData);
        }

        console.log(`[CACHE MISS] Scraping: ${cacheKey}`);
        const data = await scrapeLinkedIn(options);

        if (data.jobs && data.jobs.length > 0) {
            Cache.set(cacheKey, data, 600); // 10 mins
        }

        successResponse(res, data);

    } catch (e) {
        console.error(e);
        errorResponse(res, 500, 'Internal Server Error');
    }
};

/**
 * POST Search Handler with Helper Cache
 */
exports.searchJobsPost = async (req, res) => {
    try {
        const options = req.body;

        if (!options.searchTerm) {
            return errorResponse(res, 400, 'searchTerm is required');
        }

        options.resultsWanted = parseInt(options.resultsWanted) || 25;

        const cacheKey = Cache.generateKey('search_v1', options);
        const cachedData = Cache.get(cacheKey);

        if (cachedData) {
            return successResponse(res, cachedData);
        }

        console.log(`[CACHE MISS] Scraping: ${cacheKey}`);
        const data = await scrapeLinkedIn(options);

        if (data.jobs && data.jobs.length > 0) {
            Cache.set(cacheKey, data, 600);
        }

        successResponse(res, data);

    } catch (e) {
        console.error(e);
        errorResponse(res, 500, 'Internal Server Error');
    }
};


/**
 * GET Single Job Handler with Helper Cache
 */
exports.getJob = async (req, res) => {
    try {
        const { jobId } = req.params;

        const cacheKey = Cache.generateKey('job_v1', jobId);
        const cachedJob = Cache.get(cacheKey);

        if (cachedJob) {
            return successResponse(res, cachedJob);
        }

        console.log(`[CACHE MISS] Fetching details: ${cacheKey}`);
        const details = await getJobDetails(jobId);

        if (!details) {
            return errorResponse(res, 404, 'Job not found or could not be fetched');
        }

        // Cache job details for 1 hour (3600 seconds)
        Cache.set(cacheKey, details, 3600);

        successResponse(res, details);
    } catch (e) {
        console.error(e);
        errorResponse(res, 500, 'Internal Server Error');
    }
};
