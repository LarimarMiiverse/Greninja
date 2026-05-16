const colors = require('colors');

function getTimestamp() {
    return new Date().toISOString();
}

function success(message) {
  console.log(`${getTimestamp()} - ${colors.green(message)}`);
}

function error(message) {
    console.error(`${getTimestamp()} - ${colors.red(message)}`);
}

function warn(message) {
    console.warn(`${getTimestamp()} - ${colors.yellow(message)}`);
}

function info(message) {
    console.info(`${getTimestamp()} - ${colors.blue(message)}`);
}

module.exports = {
  success,
  error,
  warn,
  info
};