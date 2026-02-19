const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

async function testAPI() {
    try {
        console.log('Testing /api/jobs/search (GET) for React in Chennai...');
        const searchParams = {
            searchTerm: 'React',
            location: 'Chennai',
            resultsWanted: 5
        };
        const search = await axios.get(`${BASE_URL}/api/jobs/search`, { params: searchParams });
        console.log(`Found ${search.data.total} jobs.`);

        search.data.jobs.forEach((job, index) => {
            console.log(`${index + 1}. ${job.title} at ${job.companyName}`);
            console.log(`   Location: ${job.location.raw}`);
            console.log(`   Link: ${job.jobUrl}`);
            console.log('---');
        });

    } catch (error) {
        console.error('API Test Failed:', error.response ? error.response.data : error.message);
    }
}

testAPI();
