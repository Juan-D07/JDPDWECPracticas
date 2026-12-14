import {Book} from './book.js';
import {library} from './library.js';

/*
----------------------------------------------
    EJERCICIO 1. BIBLIOTECA DE LIBROS
----------------------------------------------
*/

function showMenu() {
    return prompt(`
        Selecciona una opción:
        1. Mostrar todos los libros
        2. Mostrar libros por género
        3. Mostrar precio medio
        4. Mostrar libro más leído
        5. Mostrar libros terminados
        6. Salir
    `);
}

function showBooks(){
    console.log("Titulo | Género | Precio | Horas leídas");
    for (let i=0;i<library.length;i++){
        console.log(library[i].title+" | "+library[i].genre+" | "+library[i].price+" | "+library[i].hoursReaded+" |");
    }
}

function showBooksByGenre() {
    //Genres es un array que contiene todos los géneros de los libros de la biblioteca sin repetir
    let genres = [...new Set(library.map(book => book.genre.toLowerCase()))];

    let option = prompt(`
        Selecciona un género:
        1. Ficción
        2. Distópico
        3. Romance
        4. Fantasía
        5. Thriller
        6. Misterio
        7. Clásico
        8. Poesía
        9. Aventura
        10. Épico
        11. Modernista
        12. Drama
        13. Realismo mágico
        14. Ensayo
        15. Suspense
        16. Terror
        17. Histórico
    `);
    if (!genres.includes(option.toLowerCase())){
        console.log("error en la entrada, genero no existe")
    }else{
        console.log("Libros de genero: "+option);
        for (let i=0;i<library.length;i++){
            if (library[i].genre.toLowerCase()==option.toLowerCase()){
                console.log(library[i]);
            }
        }
    }
}

function showAveragePrice() {
    let total=0;
    for (let i=0;i<library.length;i++){
        total+=library[i].price;
    }
    console.log("Precio medio: " + (total/library.length).toFixed(2));
}

function showMostReadBook() {
    let position=0;
    let maxHours=library[0].hoursReaded;
    for (let i=1;i<library.length;i++){
        if (library[i].hoursReaded>maxHours){
                maxHours=library[i].hoursReaded;1

                position=i;
            }
    }
    console.log("El libro más ledio es: " +library[position].title+" | "+library[position].genre+" | "+library[position].price+" | "+library[position].hoursReaded+" |");
}

function showFinishedBooks() {
    console.log("Libros terminados")
    for (let i=0;i<library.length;i++){
        if (library[i].finished){
            console.log(library[i]);
        }
    }

}

let continueLoop = true;
while (continueLoop) {
    let option = showMenu();

    switch (option) {
        case '1':
            showBooks();
            break;
        case '2':
            showBooksByGenre();
            break;
        case '3':
            showAveragePrice();
            break;
        case '4':
            showMostReadBook();
            break;
        case '5':
            showFinishedBooks();
            break;
        case '6':
            continueLoop = false;
            break;
        default:
            alert('Opción no válida');
    }
}