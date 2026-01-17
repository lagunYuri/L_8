// index.js - главный файл
require('dotenv').config();
console.log(`Имя: ${process.env.NAME}`);
console.log(`Фамилия: ${process.env.SURNAME}`);
console.log(`Группа: ${process.env.GROUP}`);
console.log(`Номер: ${process.env.NUMBER}`);