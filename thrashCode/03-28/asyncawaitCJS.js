const { readFile } = require('node:fs/promises');

(
    async () => {
        console.log('Cargando archivo 1...');
        const text1 = await readFile('texto.txt', 'utf-8');
        console.log('primer texto: ', text1, '\n');

        console.log('Accion intermedia...');

        console.log('Cargando archivo 2...');
        const text2 = await readFile('texto2.txt', 'utf-8');
        console.log('segundo texto: ', text2);
    }
) ();