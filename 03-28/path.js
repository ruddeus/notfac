const path = require('node:path');

console.log('La separación en rutas en este OS es con:', path.sep,'\n');

const filePath = path.join('content', 'subfolder', 'test.txt');
// Usando esta función, podemos adaptar rutas a todos los sistemas operativos, sin preocuparnos por el tipo de separación que se use en cada uno.
console.log(filePath);

const base = path.basename(filePath);
console.log(base);
// Devuelve el nombre del archivo al que hace referencia la ruta sin importar que esta exista o no, solo agarra una ruta y devuelve el nombre del archivo.

const filename = path.parse(filePath);
console.log(filename);
// Devuelve un objeto con la raíz, el directorio, el nombre del archivo y la extensión del archivo al que hace referencia la ruta sin importar que esta exista o no, solo agarra una ruta y devuelve un objeto con la información del archivo.

const extension = path.extname(filePath);
console.log(extension);
// Devuelve la extensión del archivo al que hace referencia la ruta sin importar que esta exista o no, solo agarra una ruta y devuelve la extensión del archivo.