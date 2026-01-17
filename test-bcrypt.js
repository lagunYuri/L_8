// test-bcrypt.js - тест bcrypt
const bcrypt = require('bcrypt');
const passwords = [
    'password1', 'password2', 'password3', 'password4', 'password5',
    'password6', 'password7', 'password8', 'password9', 'password10',
    'password11', 'password12', 'password13'
];

async function hashPasswords() {
    const times = [];
    
    for (let i = 0; i < passwords.length; i++) {
        const start = Date.now();
        await bcrypt.hash(passwords[i], 10);
        const end = Date.now();
        const time = end - start;
        times.push(time);
        console.log(`Пароль ${i + 1}: ${time}ms`);
    }
    
    console.log('Среднее время:', Math.round(times.reduce((a, b) => a + b) / times.length), 'ms');
}

hashPasswords();