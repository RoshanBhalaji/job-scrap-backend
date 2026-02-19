const chalk = require('chalk');
const boxen = require('boxen');
const os = require('os');
const { version } = require('../../package.json');

const getLocalIPs = () => {
    const interfaces = os.networkInterfaces();
    const ips = [];
    Object.keys(interfaces).forEach((ifname) => {
        interfaces[ifname].forEach((iface) => {
            if (iface.family === 'IPv4' && !iface.internal) {
                ips.push(iface.address);
            }
        });
    });
    return ips;
};

const logServerStart = (port, env) => {
    const localIPs = getLocalIPs();

    const title = chalk.cyan.bold(' 🚀 LinkedIn Job Scraper API ');
    const subtitle = chalk.gray(`v${version}`);

    const lines = [
        `${title} ${subtitle}`,
        '',
        `${chalk.white.bold('Environment:')}  ${env === 'production' ? chalk.red(env) : chalk.green(env)}`,
        `${chalk.white.bold('Port:')}         ${chalk.yellow(port)}`,
        '',
        `${chalk.white.bold('Local:')}        ${chalk.cyan(`http://localhost:${port}`)}`
    ];

    localIPs.forEach(ip => {
        lines.push(`${chalk.white.bold('Network:')}      ${chalk.cyan(`http://${ip}:${port}`)}`);
    });

    lines.push('', chalk.gray('Ready to scrape jobs...'));

    console.log(
        boxen(lines.join('\n'), {
            padding: 1,
            margin: 1,
            borderStyle: 'round',
            borderColor: 'cyan',
            title: 'Server Started',
            titleAlignment: 'center'
        })
    );
};

module.exports = {
    logServerStart
};
