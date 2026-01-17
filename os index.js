// os/index.js - модуль OS
const os = require('os');

function getOSInfo() {
    if (process.env.MODE !== 'admin') {
        console.log('Доступ запрещен');
        return;
    }
    
    console.log(`Платформа: ${os.platform()}`);
    console.log(`Архитектура: ${os.arch()}`);
    console.log(`Имя хоста: ${os.hostname()}`);
    console.log(`Свободная память: ${Math.round(os.freemem() / 1024 / 1024 / 1024)} GB`);
    console.log(`Всего памяти: ${Math.round(os.totalmem() / 1024 / 1024 / 1024)} GB`);
    console.log(`Главная директория: ${os.homedir()}`);
    
    const interfaces = os.networkInterfaces();
    Object.keys(interfaces).forEach(name => {
        console.log(`Интерфейс ${name}:`);
        interfaces[name].forEach(iface => {
            if (iface.family === 'IPv4') {
                console.log(`  IP: ${iface.address}`);
            }
        });
    });
}

function checkMemory() {
    const freeMemGB = os.freemem() / 1024 / 1024 / 1024;
    console.log(`Свободно памяти: ${freeMemGB.toFixed(2)} GB`);
    console.log(`Больше 4GB: ${freeMemGB > 4}`);
    return freeMemGB > 4;
}

module.exports = { getOSInfo, checkMemory };