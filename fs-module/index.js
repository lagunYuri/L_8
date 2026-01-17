const fs = require('fs');
const path = require('path');
function writeToFileSync(filePath, content) {
    fs.writeFileSync(filePath, content);
}
function readFromFileSync(filePath) {
    return fs.readFileSync(filePath, 'utf8');
}
function updateFileSync(filePath, newContent) {
    fs.writeFileSync(filePath, newContent);
}
function deleteFileContentSync(filePath) {
    fs.writeFileSync(filePath, '');
}
function cleanFileSync(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(/\d/g, '');
    content = content.toLowerCase();
    fs.writeFileSync(filePath, content);
}
function copyFileSync(source, destination) {
    const content = fs.readFileSync(source, 'utf8');
    fs.writeFileSync(destination, content);
}
function createFolderSync(folderPath) {
    if (!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath, { recursive: true });
    }
}
function deleteFolderSync(folderPath) {
    if (fs.existsSync(folderPath)) {
        fs.rmSync(folderPath, { recursive: true });
    }
}
function getAllFilePathsSync(rootPath) {
    const files = [];
    function scan(dir) {
        const items = fs.readdirSync(dir);
        items.forEach(item => {
            const fullPath = path.join(dir, item);
            const stat = fs.statSync(fullPath);
            if (stat.isDirectory()) {
                if (!item.startsWith('.') && item !== 'node_modules') {
                    scan(fullPath);
                }
            } else {
                if (!item.startsWith('.') && item !== '.gitignore') {
                    files.push(fullPath);
                }
            }
        });
    }
    scan(rootPath);
    return files;
}
function clearProjectSync(rootPath) {
    const items = fs.readdirSync(rootPath);
    items.forEach(item => {
        if (item === 'node_modules' || item === '.git' || item.startsWith('.')) {
            return;
        }
        const fullPath = path.join(rootPath, item);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            fs.rmSync(fullPath, { recursive: true });
        } else {
            fs.unlinkSync(fullPath);
        }
    });
}
module.exports = {
    writeToFileSync,
    readFromFileSync,
    updateFileSync,
    deleteFileContentSync,
    cleanFileSync,
    copyFileSync,
    createFolderSync,
    deleteFolderSync,
    getAllFilePathsSync,
    clearProjectSync
};
