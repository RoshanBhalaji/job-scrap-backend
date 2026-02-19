const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');


router.get('/search', jobController.searchJobsGet);
router.post('/search', jobController.searchJobsPost);

// Single Job Route
router.get('/:jobId', jobController.getJob);

module.exports = router;
