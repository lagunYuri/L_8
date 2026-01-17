// string-sorter/index.js - модуль сортировки строк
function sortStringsWithoutSpaces(strings) {
    return strings
        .map(str => str.replace(/\s+/g, ''))
        .sort((a, b) => a.localeCompare(b));
}

module.exports = sortStringsWithoutSpaces;