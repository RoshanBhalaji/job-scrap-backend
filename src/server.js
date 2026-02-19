const app = require('./app');
const { logServerStart } = require('./utils/logger');

const PORT = process.env.PORT || 3000;
const ENV = process.env.NODE_ENV || 'development';

app.listen(PORT, () => {
    // Call the logger helper to display the banner
    logServerStart(PORT, ENV);
});
