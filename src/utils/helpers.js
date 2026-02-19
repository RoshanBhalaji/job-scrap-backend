const cleanText = (text) => text ? text.replace(/\n/g, ' ').replace(/\s+/g, ' ').trim() : null;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const randomDelay = () => sleep(3000 + Math.random() * 2000);

const buildQueryParams = (options) => {
    const params = new URLSearchParams();
    params.append('keywords', options.searchTerm);

    if (options.location) params.append('location', options.location);
    if (options.distance) params.append('distance', options.distance);

    if (options.isRemote) params.append('f_WT', '2');

    if (options.jobType) {
        const typeMap = {
            'fulltime': 'F',
            'parttime': 'P',
            'contract': 'C',
            'temporary': 'T',
            'internship': 'I',
            'volunteer': 'V',
            'other': 'O'
        };
        const val = typeMap[options.jobType.toLowerCase()];
        if (val) params.append('f_JT', val);
    }

    if (options.jobLevel) {
        const levelMap = {
            'internship': '1',
            'entry_level': '2',
            'associate': '3',
            'mid_senior': '4',
            'director': '5',
            'executive': '6'
        };
        const val = levelMap[options.jobLevel.toLowerCase()];
        if (val) params.append('f_E', val);
    }

    if (options.hoursOld) {
        params.append('f_TPR', `r${options.hoursOld * 3600}`);
    }

    return params;
};

module.exports = {
    cleanText,
    sleep,
    randomDelay,
    buildQueryParams
};
