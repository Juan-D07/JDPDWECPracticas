
/*
------------------------------------------------------------
    EJERCICIO 3: DEPURACIÓN DE CÓDIGO
    Corrige los 10 errores que hay en el siguiente código.
------------------------------------------------------------
*/

// cambiar nombre de variable a mayusculas
const NOMBRE = "Alex";
let edad = "20";
// cambiar de const a let
let mayorEdad = false;

// usar funcion Number para validar correctamente
if (Number(edad) >= 18) {
    mayorEdad = true;
}
// Cambiar el nombre de la variable y escribir los parentesis en la funcion  toUpperCase                   
console.log("Usuario: " + NOMBRE.toUpperCase());

let numeros = [10, 20, 30, 40];

//Cambiar el bucle de i <= numeros.length a i < numeros.length
for (let i = 0; i < numeros.length; i++) {
    console.log(numeros[i]);
}

function calcularMedia(lista) {
    let suma = 0;

    lista.forEach(numero => {
        // añadir numero a suma en vez de asignar el valor de numero a suma
        suma += numero;
    });

    return suma / lista.length;
}

console.log("Media: " + calcularMedia(numeros).toFixed(2));

let precio = "19.99";
// usar funcion Number para validar correctamente
if (Number(precio) === 19.99) {
    console.log("Precio correcto");
}
// cambiar el nombre de la funcion a mayusculas y agregar parentesis en el final de la funcnion random
const ALEATORIO = Math.floor(Math.random() * 10) + 1;
                                // cambiar el nombre de la funcion a matusculas
console.log("Número aleatorio: " + ALEATORIO);