console.log("URL: "+location);

console.log("Protocolo: "+location.protocol);
console.log("IP: "+location.hostname);
console.log("Puerto: "+location.port);
console.log("Camino: "+location.pathname);

//location.reload();
// location.href="https://amazon.es";
// location.href="https://youtube.com";
// location.href="https://google.com";
// history.back()
// console.log(history.length);

console.log(screen.width); 
console.log(screen.height); 
console.log(screen.availWidth); 
console.log(screen.availHeight);

// const temporizador=setTimeout(()=>console.log("han pasado dos segundos"), 2000);
// clearTimeout(temporizador)

console.log("Preparado partida");
const temporizador=setTimeout(()=>console.log("partida lista"), 3000);
console.log("Puedes seguir jugando");

function avisar(){console.log("Revisa tu inventario");}
let avisoTask = setTimeout(avisar, 5000);

clearTimeout(avisoTask);


// setInterval(()=>{console.log("xdddd");}, 1000);
// let segundos = 5; 
// const intervalo = setInterval(() => { 
//     console.log(segundos); 
//     segundos--; 
//     if (segundos < 0) { 
//         clearInterval(intervalo); 
//         console.log("¡DESPEGUE!"); 
//     } 
// }, 1000);


const ventana = window.open("https://github.com","_blank"); 
temporizador=setTimeout(()=>ventana.close(), 3000);