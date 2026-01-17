const loadData = require('./data-loader');
const sortStrings = require('./string-sorter');
const fsModule = require('./fs-module');
async function main() {
    const result = await loadData('https://jsonplaceholder.typicode.com/users');
    if (result.error) {
        console.log('Ошибка:', result.error);
        return;
    }
    const names = result.data.map(user => user.name);
    const emails = result.data.map(user => user.email);
    const sortedNames = sortStrings(names);
    fsModule.createFolderSync('users');
    fsModule.writeToFileSync('users/names.txt', sortedNames.join('\n'));
    fsModule.writeToFileSync('users/emails.txt', emails.join('\n'));
    console.log('Создана папка users с файлами');
}
main();
