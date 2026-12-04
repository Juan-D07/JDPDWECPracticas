//Ejercicio 1
// fetch("./Data/perfil.json")
//   // 1. Convierte la respuesta a un objeto de JS
//   .then(response => response.json())

//   // 2. Bloque OPCIONAL para validar los datos
//   .then(data => {
//     if (!data || typeof data.nivel !== 'number') {
//       throw new Error("Validación fallida: 'level' no existe o no es un número.");
//     }
//     return data; // Si todo está bien, pasamos los datos al siguiente .then()
//   })

//   // 3. Bloque para asignar y usar los datos
//   .then(data => {
//     localStorage.setItem("profile",JSON.stringify(data));
//   })

//   // Captura tanto errores de red, de conversión a JSON, como de validación
//   .catch(error => console.error('Error en el proceso:', error.message));


// const profile =JSON.parse(localStorage.getItem("profile"));
// console.log("Nombre del jugador: "+profile.nombre +"\n nivel del jugador: "+profile.nivel);

// Ejercicio 2
// fetch("./Data/preferencias.json")
//   .then(response => response.json())

//   .then(data => {
//     localStorage.setItem("preferences",JSON.stringify(data));
//   })


// const preferences =JSON.parse(localStorage.getItem("preferences"));
// console.log("Idioma del usuario: "+preferences.idiomas[0]);
// console.log("Lugares favoritos del usuario:");

// preferences.favoritos.forEach((lugar) => {
//     console.log(lugar);
// })

// preferences.favoritos.push("Montaña");

// preferences.volumen=40;
// preferences.sonido=false;

// // creacion en local storage
// localStorage.setItem("Newpreferences",JSON.stringify(preferences));
// // creacion de JSON
// let preferencejson = JSON.parse(JSON.stringify(preferences))

// Ejercicio 3
fetch("./Data/personaje.json")
  .then(response => response.json())

  .then(data => {
    localStorage.setItem("player",JSON.stringify(data));
  })


const player =JSON.parse(localStorage.getItem("player"));
console.log(player);
console.log(player.estadisticas.vida);
console.log(player.posicion.zona);

player.estadisticas.vida-=20;
player.posicion+=5;
player.inventario.push("escudo");

localStorage.setItem("practica_personaje",JSON.stringify(player));

// localStorage.removeItem("Newpreferences")
