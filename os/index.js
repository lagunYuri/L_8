const os = require('os');
function getOSInfo() {
    if (process.env.MODE !== 'admin') {
        console.log('Доступ запрещен');
        return;
    }
    console.log(`Платформа: ${os.platform()}`);
    console.log(`Свободная память: ${Math.round(os.freemem() / 1024 / 1024 / 1024)} GB`);
    console.log(`Главная директория: ${os.homedir()}`);
    console.log(`Имя: ${os.hostname()}`);
}
function checkMemory() {
    const freeMemGB = os.freemem() / 1024 / 1024 / 1024;
    console.log(`Свободно памяти: ${freeMemGB.toFixed(2)} GB`);
    console.log(`Больше 4GB: ${freeMemGB > 4}`);
    return freeMemGB > 4;
}
module.exports = { getOSInfo, checkMemory };
