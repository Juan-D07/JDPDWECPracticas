// EJERCICIO 1 · JORNADAS AUDIOVISUALES

// 1.1 · 0,75 pt
// Recorre las sesiones de #programa. Escribe en .estado «Cancelada» si el article tiene
// la clase cancelada, aunque marque cero plazas. En las demás, lee .plazas. Con cero,
// añade la clase completa y escribe «Completa». Con plazas, añade disponible y escribe
// «Disponible». Conserva el resto de la ficha.
function clasificarSesiones() {
    const sesion = document.querySelectorAll(".sesion");
    let estado = document.querySelectorAll(".estado");
    let plaza = document.querySelectorAll(".plazas");
    let counter=0;

    sesion.forEach((sess) => {
    
    if (sess.classList.contains("cancelada")){
        estado[counter].textContent="Cancelada"
    }
    else if (plaza[counter].textContent==0 ){
        estado[counter].textContent="Completa"
        sess.classList.add("completa")
    }
    else {
        estado[counter].textContent="Disponible"
        sess.classList.toggle("disponible")
    }

    counter++
});

}

// 1.2 · 0,5 pt
// Antes de mover fichas, escribe en #total el número de sesiones, en #libres el de
// disponibles, en #llenas el de completas y en #bajas el de canceladas. Cuenta sesiones
// por su clase, no sumes las plazas.
function actualizarResumen() {
    const sesions = document.querySelectorAll(".sesion");
    const total = document.querySelector("#total");
    const bajas = document.querySelector("#bajas");
    const llenas = document.querySelector("#llenas");
    const free = document.querySelector("#libres");
    let cou=0;
    let canceladas=0;
    let libres =0;
    let completadas =0
    sesions.forEach((sess) => {
        if (sess.classList.contains("cancelada")){
            canceladas++
        }
        if (sess.classList.contains("completa")){
            libres++
        }
        if (sess.classList.contains("disponible")){
            completadas++
        }
        cou++;
    });
    
    total.textContent=cou;
    bajas.textContent=canceladas;
    free.textContent=libres;
    llenas.textContent=completadas;

}

// 1.3 · 0,75 pt
// Localiza las sesiones canceladas de #programa. Desde cada una, busca su sala y lee el
// h2. Crea un span de clase origen con el nombre de la sala, añádelo a la ficha y mueve
// el article original al final de #cancelaciones. Respeta el orden de aparición y evita
// duplicados.
function moverCanceladas() {
    const cancelaciones = document.querySelector("#cancelaciones");
    const salas = document.querySelectorAll(".sala");
    salas.forEach((sala) => {
        const nombre = sala.querySelector("h2");
        const sesions = sala.querySelectorAll(".sesion");
        sesions.forEach((sess) => {

            if (sess.classList.contains("cancelada")){
                const nuevospan = document.createElement("span");
                nuevospan.classList.add("origen");
                nuevospan.textContent=nombre.textContent;
                sess.appendChild(nuevospan);
                cancelaciones.appendChild(sess)
            }
        })
    })
}

// 1.4 · 1 pt
// En cada sala, busca la primera sesión disponible y añade a su article la clase
// destacada. Escribe en .proxima su hora y título, por ejemplo «09:00 · Luz natural». Si
// no hay disponibles, escribe «Sin plazas» y añade a la sala la clase cerrada. Si la
// destacada tiene un hermano anterior, añade a ese hermano la clase previa.
function destacarPorSala() {
    const salas = document.querySelectorAll(".sala");
    salas.forEach((sala) => {
        const sesions = sala.querySelectorAll(".sesion");
        const proxima = sala.querySelector(".proxima");
        let primera=true;
        let anterior =null
        sesions.forEach((sess) => {
            const time = sess.querySelector("time");
            const h3 = sess.querySelector("h3");
            if (sess.classList.contains("disponible") && primera){
                proxima.textContent=time.textContent+" • "+h3.textContent;
                sess.classList.add("destacada")
                primera=false;
                if(anterior!=null){
                    anterior.classList.add("previa")
                }
            }
            anterior=sess;
        });
        if(primera){
            proxima.textContent="Sin plazas";
            sala.classList.add("cerrada")
        }
    });
}

// 1.5 · 1 pt
// Vacía #guia. Por cada sesión disponible crea un li con el formato «Sala Hufflepuff · 09:00 · Luz
// natural (4 plazas)». Obtén la sala desde la ficha y conserva el orden del programa. Si
// no queda ninguna disponible, crea un único li con «Sin sesiones disponibles».
function crearGuia() {
    const guia = document.querySelector("#guia");
    guia.innerHTML="";
    let counter=0;
    const salas = document.querySelectorAll(".sala");
    salas.forEach((sala) => {
        const nombre = sala.querySelector("h2");
        const sesions = sala.querySelectorAll(".sesion");
        sesions.forEach((sess) => {
            const time = sess.querySelector("time");
            const h3 = sess.querySelector("h3");
            const plazas = sess.querySelector(".plazas");
            if (sess.classList.contains("disponible")){
                counter++;
                const nuevoli = document.createElement("li");
                nuevoli.textContent="<<"+nombre.textContent+" • "+time.textContent+" • "+h3.textContent+" ("+plazas.textContent +" plazas)>>";
                guia.appendChild(nuevoli);
            }
        })
    })
    if(counter==0){
        const nuevoli = document.createElement("li");
        nuevoli.textContent="<<Sin sesiones disponibles>>";
        guia.appendChild(nuevoli);
    }
  
}

// Ejecución inicial. Mantén este orden.
clasificarSesiones();
actualizarResumen();
moverCanceladas();
destacarPorSala();
crearGuia();
