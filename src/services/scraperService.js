const axios = require('axios');
const cheerio = require('cheerio');
const { HEADERS, BASE_URL, JOB_VIEW_URL } = require('../config/constants');
const { cleanText, randomDelay, buildQueryParams } = require('../utils/helpers');

const parseJobCard = ($, element) => {
    const jobUrl = $(element).find('a.base-card__full-link').attr('href')?.split('?')[0] || null;
    const jobId = jobUrl ? 'li-' + jobUrl.split('-').pop() : null;

    return {
        id: jobId,
        title: cleanText($(element).find('.base-search-card__title').text()),
        companyName: cleanText($(element).find('.base-search-card__subtitle').text()),
        companyUrl: $(element).find('.base-search-card__subtitle a').attr('href') || null,
        companyLogo: $(element).find('.artdeco-entity-image').attr('data-delayed-url') || null,
        location: {
            raw: cleanText($(element).find('.job-search-card__location').text())
        },
        datePosted: $(element).find('time').attr('datetime') || null,
        jobUrl: jobUrl,
        salary: cleanText($(element).find('.job-search-card__salary-info').text()),
        jobType: null
    };
};

async function getJobDetails(jobId) {
    try {
        const cleanId = jobId.replace('li-', '');
        const url = `${JOB_VIEW_URL}/${cleanId}`;

        await randomDelay();
        const { data } = await axios.get(url, { headers: HEADERS });
        const $ = cheerio.load(data);

        return {
            description: $('div.show-more-less-html__markup').html() || null,
            jobUrlDirect: cleanText($('#applyUrl').attr('href')) || null,
            criteria: {
                seniority: cleanText($('.description__job-criteria-item:contains("Seniority level") span').text()),
                type: cleanText($('.description__job-criteria-item:contains("Employment type") span').text()),
                function: cleanText($('.description__job-criteria-item:contains("Job function") span').text()),
                industry: cleanText($('.description__job-criteria-item:contains("Industries") span').text())
            }
        };
    } catch (error) {
        console.error(`Failed to fetch details for ${jobId}: ${error.message}`);
        return null;
    }
}

async function scrapeLinkedIn(options) {
    const results = [];
    const resultsWanted = Math.min(options.resultsWanted || 25, 100);
    let start = 0;

    console.log(`Starting scrape for: ${options.searchTerm}, target: ${resultsWanted}`);

    const baseParams = buildQueryParams(options);

    while (results.length < resultsWanted) {
        const url = `${BASE_URL}?${baseParams.toString()}&start=${start}`;

        console.log(`Fetching: ${url}`);

        try {
            await randomDelay();
            const response = await axios.get(url, {
                headers: HEADERS,
                validateStatus: (status) => status < 500
            });

            if (response.status === 429) {
                console.warn('Rate limited (429). Stopping scrape.');
                break;
            }

            const html = response.data;
            const $ = cheerio.load(html);

            const jobCards = $('li');

            if (jobCards.length === 0) {
                console.log('No more jobs found.');
                break;
            }

            for (let i = 0; i < jobCards.length; i++) {
                if (results.length >= resultsWanted) break;

                const cardData = parseJobCard($, jobCards[i]);
                if (!cardData.id) continue;

                if (options.fetchDescription) {
                    const details = await getJobDetails(cardData.id);
                    if (details) {
                        cardData.description = details.description;
                        cardData.jobUrlDirect = details.jobUrlDirect;
                        cardData.jobLevel = details.criteria.seniority;
                        cardData.jobType = details.criteria.type || cardData.jobType;
                        cardData.jobFunction = details.criteria.function;
                        cardData.companyIndustry = details.criteria.industry;
                    }
                }

                results.push(cardData);
            }

            start += 25;

        } catch (err) {
            console.error('Error in scrape loop:', err.message);
            break;
        }
    }

    return {
        total: results.length,
        jobs: results
    };
}

module.exports = {
    scrapeLinkedIn,
    getJobDetails
};
