let matriz = new Array(4).fill().map(x => new Array(9).fill(0))

// let matriz = new Array(5).fill().map(
//     () => new Array(5).fill(0).map(
//         () => Math.round(Math.random()*(100))
//     ))

// matriz.forEach((lista) => {
//     console.log(lista);
    // lista.forEach((num => {
    //     num=Math.round(Math.random()*(100));
    //     console.log(num);
    // })) 
// })


// matriz.forEach((lista) => {
//     lista.forEach((num => {
//         console.log(num);
//     })) 
// })


















// let operacion =prompt("selecciona tu operacion por su numero \n 1. Suma \n 2. Substracción \n 3. Multiplicación \n 4. Division \n 6. Potencia", "Escribe solo el numero");
// let num1 = parseFloat(prompt("Primer Numero","Escribe solo el numero"));
// let num2 =parseFloat(prompt("Segundo Numero","Escribe solo el numero"));

// let suma = (x1,x2) => x1+x2;
// let resta = (x1,x2) => x1-x2;
// let multi = (x1,x2) => x1*x2;
// let divi = (x1,x2) => x1/x2;
// let xd = (x1,x2) => ""+num1 +num2;
// let powerof = (x1,x2) => x1**x2;


// switch (operacion)  {
//     case "1":
//         alert(suma(num1,num2));
//         break
//     case "2":
//         alert(resta(num1,num2));
//         break
//     case "3":
//         alert(multi(num1,num2));
//         break
//     case "4":
//         alert(divi(num1,num2));
//         break
//     case "5":
//         alert(xd(num1,num2));
//         break
//     case "6":
//         alert(powerof(num1,num2));
//         break
//     default:
//         alert("Error en la entrega, vuelve a intenar")
// }









class Producto {
    constructor(nombre,precio, stock){
        this.nombre=nombre;
        this.precio=precio;
        this.stock=stock;
    }
}

let prod1 = new Producto("teclado", 29.99,15);

let prod2 = new Producto("raton", 14.50,30);

console.log(prod1.nombre)
console.log(prod2)
































