const fs = require('node:fs');
 

const stats = fs.statSync('fs.js');
console.log(
    stats.isFile(),'\n',
    stats.isDirectory(),'\n',
    stats.isSymbolicLink(),'\n',
    stats.size
);

console.log('Cargando archivo 1...');

fs.readFile('texto.txt', 'utf-8', (err, data) => {
    console.log(data, '\n'
    );
});

console.log('Cargando archivo 2...');

fs.readFile('texto2.txt', 'utf-8', (err, data) => {
    console.log(data);
});