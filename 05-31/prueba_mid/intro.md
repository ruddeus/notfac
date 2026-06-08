Introduccion a JavaScript

Conceptos basicos con ejemplos de codigo

1. Variables

En JavaScript moderno usamos let y const para declarar variables. La diferencia principal es
que const no puede reasignarse una vez declarada.

const nombre = 'Felipe';

let edad = 25;

edad = 26;        // OK, let permite reasignacion

nombre = 'Juan';  // Error, const no se puede reasignar

2. Funciones

Hay dos formas principales de definir funciones: la declaracion clasica y las arrow functions.
Las arrow functions son mas concisas y tienen un comportamiento diferente con el contexto
de this.

// Funcion clasica

function saludar(nombre) {

  return 'Hola, ' + nombre;

}

// Arrow function

const saludar = (nombre) => {

  return 'Hola, ' + nombre;

};

// Arrow function simplificada (retorno implicito)

const saludar = (nombre) => 'Hola, ' + nombre;

3. Arrays y metodos funcionales

Los arrays en JavaScript tienen metodos muy utiles para transformar y filtrar datos sin
necesidad de escribir loops manuales.

const numeros = [1, 2, 3, 4, 5];

// map: transforma cada elemento

const dobles = numeros.map((n) => n * 2);

// [2, 4, 6, 8, 10]

// filter: filtra elementos segun condicion

const pares = numeros.filter((n) => n % 2 === 0);

// [2, 4]

// reduce: acumula un resultado

const suma = numeros.reduce((acc, n) => acc + n, 0);

// 15

4. Objetos

Los objetos permiten agrupar datos relacionados bajo una misma estructura. Se accede a
sus propiedades con punto o con corchetes.

const usuario = {

  nombre: 'Felipe',

  edad: 25,

  activo: true

};

console.log(usuario.nombre);      // 'Felipe'

console.log(usuario['edad']);     // 25

// Desestructuracion

const { nombre, edad } = usuario;

console.log(nombre, edad);        // 'Felipe' 25

5. Promesas y async/await

JavaScript es asincrono por naturaleza. Las promesas y async/await permiten manejar
operaciones que toman tiempo, como llamadas a una API, sin bloquear la ejecucion del
programa.

// Con promesas

fetch('https://api.ejemplo.com/datos')

  .then((response) => response.json())

  .then((datos) => console.log(datos))

  .catch((error) => console.error(error));

// Con async/await (mas legible)

async function obtenerDatos() {

  try {

    const response = await fetch('https://api.ejemplo.com/datos');

    const datos = await response.json();

    console.log(datos);

  } catch (error) {

    console.error(error);

  }

}


