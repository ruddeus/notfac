const fs = require('node:fs');
const path = require('node:path');

const folder = process.argv[2] ?? '.';

async function ls(directorio) {

fs.readdir(folder, (err, files) => {
    // el error va primero asi no nos olvidamos de implemetarlo
    if (err) {
        console.error('Error al leer el directorio:', err);
        return
    }
    files.forEach(file => {
        const filePath = path.join(folder, file);
        fs.stat(filePath, (err, stats) => {

    })
})};

ls(folder);