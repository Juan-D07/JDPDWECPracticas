
/*
----------------------------------------------
    EJERCICIO 2. RESERVA DE ASIENTOS DE CINE
----------------------------------------------
*/

const SEATS = [
    [null, null, "Ana", null, null],
    [null, "Luis", null, null, null],
    ["Marta", null, null, "Carlos", null],
    [null, null, null, null, "Lucía"],
    [null, "Javier", null, null, null]
];

function showMenu() {
    return prompt(`
        Selecciona una opción:
        1. Mostrar asientos
        2. Mostrar reservas
        3. Mostrar asientos libres
        4. Reservar asiento
        5. Liberar asiento
        6. Salir
    `);
}

function showSeats() {
    let output="";
    
    for (let i=0;i<SEATS.length;i++){
        let fila="";
        for (let j=0;j<SEATS[i].length;j++){
            fila+=SEATS[i][j]==null?"[ ] ":"["+SEATS[i][j]+"]";
        }
        output+=fila+"\n";
    }
    console.log(output);
}

function showReservations() {
    let output="";
    
    for (let i=0;i<SEATS.length;i++){
        for (let j=0;j<SEATS[i].length;j++){
            output+=SEATS[i][j]==null? "" : "Butaca "+(i+1) +","+(j+1)+": "+SEATS[i][j]+"\n";
        }
    }
    console.log(output);

}

function showFreeSeats() {

    let output="";
    
    for (let i=0;i<SEATS.length;i++){
        let fila="";
        for (let j=0;j<SEATS[i].length;j++){
            fila+=SEATS[i][j]==null?"Butaca "+(i+1) +","+(j+1)+" | ":"";
        }
        output+=fila+"\n";
    }
    console.log(output);
}

function reserveSeat() {
    let position=prompt("Introudcir la posicion de un asiento separado por una coma (fila:1-5 (inclusivo),columna:1-5 (inclusivo), ejemplo:'1,2')").split(",");
    position[0]=Number(position[0])-1;
    position[1]=Number(position[1])-1;

    if ((position[0]<0 || position[0]>4) || (position[1]<0 || position[1]>4)){
        console.log("Posicion no valida (fila:1-5 (inclusivo),columna:1-5 (inclusivo), ejemplo:'1,2')");
    } else if (SEATS[position[0]][position[1]]!=null){
        console.log("El Asiento ya esta reservado");
    }
    else{

    let name= prompt("Introudcir nombre de la reserva");

    SEATS[position[0]][position[1]]=name;
    let fecha= new Date();
    fecha.setTime(Date.now());
    console.log("Reserva realizada en el dia " +fecha.getDay()+"/"+fecha.getMonth()+"/"+fecha.getFullYear()+" a las "+fecha.getHours()+":"+fecha.getMinutes()+":"+fecha.getSeconds());

    }
}

function freeSeat() {
    let position=prompt("Introudcir la posicion de un asiento separado por una coma (fila:1-5 (inclusivo),columna:1-5 (inclusivo), ejemplo:'1,2')").split(",");
    position[0]=Number(position[0])-1;
    position[1]=Number(position[1])-1;

    if ((position[0]<0 || position[0]>4) || (position[1]<0 || position[1]>4)){
        console.log("Posicion no valida (fila:1-5 (inclusivo),columna:1-5 (inclusivo), ejemplo:'1,2')");
    } else if (SEATS[position[0]][position[1]]==null){
        console.log("El Asiento ya estaba liberado");
    }
    else{
    SEATS[position[0]][position[1]]=null;
    console.log("Asineto Liberado");
    }
}


let continueLoop = true;
while (continueLoop) {
    let option = showMenu();
    switch (option) {
        case "1":
            showSeats();
            break;
        case "2":
            showReservations();
            break;
        case "3":
            showFreeSeats();
            break;
        case "4":
            reserveSeat();
            break;
        case "5":
            freeSeat();
            break;
        case "6":
            continueLoop = false;
            break;
        default:
            alert("Opción no válida");
    }
}