const os = require('os');

console.log('System Information:');
console.log('Platform:', os.platform());
console.log('Architecture:', os.arch());
console.log('CPUs:', os.cpus().length);
console.log('Total Memory:', Math.round(os.totalmem() / 1024 / 1024), 'MB');
console.log('Free Memory:', Math.round(os.freemem() / 1024 / 1024), 'MB');
console.log('Hostname:', os.hostname());
console.log('User:', os.userInfo().username);
