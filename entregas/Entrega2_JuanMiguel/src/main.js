
// clase de Item
class Item {
    constructor(name, description, quantity, maxStack){
        this.name=name;
        this.description=description;
        this._quantity=quantity;
        this.maxStack=maxStack
    }
    set quantity(value){

        if (Number.isInteger(value))this._quantity=value
    }

    get quantity(){
        return this._quantity
    }


    showInfo(){
        console.log("Nombre: " + this.name + "\n Descripcion: " + this.description + "\n Quantity: "+ this.quantity +"\n maxStack: "+ this.maxStack);
    }

    compareTo(item){
        if (this.constructor===item.constructor){
            return this.name === item.name
        }
        return false;
    }
}

// Seleccion de elementos del DOM
const inventarioDOM = document.querySelector(".panel");
const barraRapida = document.querySelector("#barraRapida");
const inventarioPrincipal = document.querySelector("#inventarioPrincipal");
if (inventarioDOM === null) {
  throw new Error("Falta #inventario");
}

// botones principales y mensaje
const mensajeEstado = document.querySelector("#mensajeEstado");
const btnAbrirAnadir = document.querySelector("#btnAnadir");

// declaracon de las constantes para el Dialogo Añadir
const dialogAnadir = document.querySelector("#dialogAnadir");
const formAnadir = document.querySelector("#formAnadir");
const pasoNombre = document.querySelector("#pasoNombre");
const pasoDetalles = document.querySelector("#pasoDetalles");
const camposObjetoNuevo = document.querySelector("#camposObjetoNuevo");
const nombreSeleccionadoModal = document.querySelector("#nombreSeleccionadoModal");

// elementos de los inputs del dialogo añadir
const inputNombre = document.querySelector("#inputNombre");
const inputDescripcion = document.querySelector("#inputDescripcion");
const inputMaxStack = document.querySelector("#inputMaxStack");
const inputCantidad = document.querySelector("#inputCantidad");

// input de los botones del dialogo añadir
const btnContinuar = document.querySelector("#btnContinuar");
const btnConfirmarAnadir = document.querySelector("#btnConfirmarAnadir");
const btnCancelar1 = document.querySelector("#btnCancelar1");
const btnCancelar2 = document.querySelector("#btnCancelar2");

// variables de la aplicacion
let inventario = [];
// Fila y columna
let casillaSeleccionada = null;
let objetoEncontrado = null;
let nombreTemp = "";

// cinversion de los datos JSON a objetos
function crearObjetosInventario(datosJSON) {

  let nuevaMatriz = [];
  for (let i = 0; i < datosJSON.length; i++) {
    let fila = [];
    for (let j = 0; j < datosJSON[i].length; j++) {
      let celda = datosJSON[i][j];
      
      if (celda === null) {
        fila.push(null);
      } else {
        fila.push(new Item(celda.name, celda.description, celda.quantity, celda.maxStack));
      }
    }
    nuevaMatriz.push(fila);
  }
  console.log(datosJSON);
  return nuevaMatriz;
}
// funcion para preparar los datos para enviar al servidor
function prepararDatosParaGuardar() {
  let matrizLimpia = [];
  // recorrido de la matriz del inventario para crear una nueva matriz con objetos
  for (let i = 0; i < inventario.length; i++) {
    let fila = [];
    for (let j = 0; j < inventario[i].length; j++) {
      let slot = inventario[i][j];
      if (slot === null) {
        fila.push(null);
      } else {
        // creamos un objeto con las variables de la clase para enviar al servidor
        fila.push({
          name: slot.name,
          description: slot.description,
          quantity: slot.quantity,
          maxStack: slot.maxStack
        });
      }
    }
    // añadimos la fila a la matriz limpia
    matrizLimpia.push(fila);
  }
  return matrizLimpia;
}
// funcion para cargar el inventario desde el servidor
async function cargarInventario() {
  try {
    const respuesta = await fetch("/inventario",{method: "GET"});
    if (!respuesta.ok) throw new Error("Error al cargar el inventario");
    const datos = await respuesta.json();
    inventario = crearObjetosInventario(datos);
    actualizarInventarioDOM();
    console.log(datos);
  } catch (error) {
    console.error(error);
    mensajeEstado.textContent = "Error al conectar con el servidor.";
  }
  
}
// funcion para guardar el inventario en el servidor
async function guardarEnServidor(mensajeExito) {
  try {
    const datosAEnviar = prepararDatosParaGuardar();
    const respuesta = await fetch("/inventario", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // convierte el array a texto json
      body: JSON.stringify(datosAEnviar)
    });
    if (!respuesta.ok) throw new Error("Error al guardar el inventario");
    const datosGuardados = await respuesta.json();
    inventario = crearObjetosInventario(datosGuardados);
    // actualizamos el DOM del inventario una vez que se ha guardado en el servidor
    actualizarInventarioDOM();
    mensajeEstado.textContent = mensajeExito;
  } catch (error) {
    console.error(error);
    mensajeEstado.textContent = "No se pudieron guardar los cambios.";
  }
}

// funcion para actualizar el DOM del inventario
function actualizarInventarioDOM() {
  barraRapida.innerHTML="";
  inventarioPrincipal.innerHTML="";
  for (let i = 0; i < inventario.length; i++) {
    for (let j = 0; j < inventario[i].length; j++) {
      const slot = inventario[i][j];
      const nuevoContenedor = document.createElement("div");
      nuevoContenedor.innerHTML=slot==null?"<span class='nombreObjeto'></span>":"<span class='nombreObjeto'>"+slot.name+"\n "+slot.quantity+"/"+slot.maxStack+"   </span>";
      nuevoContenedor.classList.add("objeto");
      console.log("xd");
      if(i==0){
        barraRapida.appendChild(nuevoContenedor);
      }
      else{
        inventarioPrincipal.appendChild(nuevoContenedor);
      }
    }
  }
}

// funcion para seleccionar un hueco del inventario
function seleccionarHueco(event) {
  const target = event.target;
  if (!(target instanceof Element)) return;

  // subimos hasta el hueco mas cercano.
  const hueco = target.closest(".hueco.ocupado");
  if (!hueco || !inventarioDOM.contains(hueco)) return;

  // se lee la posicion del hueco seleccionado y se actualiza el estado de la aplicacion
  const fila = Number(hueco.dataset.fila);
  const columna = Number(hueco.dataset.columna);
  const slot = inventario[fila][columna];
  if (slot === null) return;

  // se guarda la casilla seleccionada y se habilita el boton de eliminar
  casillaSeleccionada = { fila: fila, columna: columna };
  btnAbrirEliminar.disabled = false;
  mensajeEstado.textContent = "Seleccionado: " + slot.name + " " + slot.quantity + "/" + slot.maxStack;
  actualizarInventarioDOM();
}

inventarioDOM.addEventListener("click", seleccionarHueco);

// funcion para buscar un objeto por nombre en el inventario
function buscarObjeto(nombreBuscado) {
  let nombre = nombreBuscado;
  for (let i = 0; i < inventario.length; i++) {
    for (let j = 0; j < inventario[i].length; j++) {
      if (inventario[i][j] !== null && inventario[i][j].name === nombre) {
        // devuelve el primer item que coincida con el nombre buscado
        return inventario[i][j];
      }
    }
  }
  // no devuelve nada si no existe
  return null;
}



//busca si hay un espacio vacio en el inventario, devuelve un array con la posicion de primera ocurrencia, si no devuelve null
function searchFreeSpace(){
    for(let i=0; i<inventario.length;i++){
        for(let j=0; j<inventario[i].length;j++) {
            if (inventario[i][j]==null) return [i,j];
        }
    }
    return null;
}

//busca por un espacio que te guarde un objeto con el mismo nombre que la cadena en el parametro y que no tenga el maximo stack
//devuelve un array con la posicion de primera ocurrencia, si no devuelve null
function searchFreeSpaceN(nameS){
    for(let i=0; i<inventario.length;i++){
        for(let j=0; j<inventario[i].length;j++) {
            if (inventario[i][j]!= null && inventario[i][j].name==nameS && inventario[i][j].maxStack>inventario[i][j].quantity) return [i,j];
        }
    }
    return null;
}

//Anade un objeto al inventario
// objN: nombre del objeto que introducio el usuario (object Name)
// objQ: cantidad del objeto que introducio el usuario (object Quantity)
// objD: descripcion del objeto que introducio el usuario (object Description)
// objMax: cantidad maximas del stack del objeto que introducio el usuario (object MaxStack)
function addItem(objN,objD,objQ,objMax){
    // si el objeto tiene el nombre espada o pico, la cantidad introducida es igual a uno
    // y hay espacio libre, el objeto es anadido.
    // if (objMax==1){
    //     counter=0;
    //     for (let i=0;i<objQ;i++){
    //         position=searchFreeSpace();
    //         if (position==null) return "el inventario esta lleno \t se han añadido "+counter+" "+objN+"(s)";
    //         inventario[position[0]][position[1]]=new Item(objN, itemsDescription[objN], 1,itemsMaxStack[objN]);
    //         counter++;
    //     }
    //     return "Se han añadido "+counter+" "+objN+"(s)";
    // }

    // si el objeto tiene el nombre manzana, piedra o antorcha, la cantidad introducida es correcta
    
    //mientras haiga objetos del mismo nombre con espacio y todavia haiga cantidad por anadir 
    let position=searchFreeSpaceN(objN);
    console.log(position)
    while(position!=null && objQ>0){
        //si la cantidad entra a media en un stack
        if(inventario[position[0]][position[1]].quantity+objQ>objMax){
            objQ= inventario[position[0]][position[1]].quantity+objQ-objMax
            inventario[position[0]][position[1]].quantity =objMax;
        }
        //si la cantidad entra por completo a un stack
        else if (inventario[position[0]][position[1]].quantity+objQ<=objMax){
            inventario[position[0]][position[1]].quantity+=objQ;
            objQ=0;
            return objQ;
        }
        position=searchFreeSpaceN(objN);
    }
    // si todavia queda cantidad y los objetos con el mismo nombre estan llenos
    while(objQ>0){
        position=searchFreeSpace();
        console.log(position)
        if (position==null) return objQ;
        inventario[position[0]][position[1]]=objQ<objMax?new Item(objN, objD, objQ,objMax):new Item(objN, objD, objMax,objMax);
        objQ-=objMax;
    }
    

    return 0;
}


// eventos del dialogo añadir. Resetea los campos y muestra el primer paso del dialogo
function abrirDialogAñadir() {
  inputNombre.value = "";
  inputDescripcion.value = "";
  inputMaxStack.value = "";
  inputCantidad.value = "";

  btnContinuar.disabled = true;
  btnConfirmarAnadir.disabled = true;

  pasoNombre.hidden = false; // mostramos el primer paso del dialogo
  pasoDetalles.hidden = true; // ocultamos el segundo paso del dialogo
  dialogAnadir.showModal();
}

// se ejecuta cada vez que se escribe en el input del nombre, habilitando o deshabilitando el boton de continuar
function validarPasoNombre() {
  btnContinuar.disabled = inputNombre.value.trim() === "";
}

// pasa del paso 1 al 2 ocultando o monstrando los cxampos segun si el objeto existe
function avanzarPasoDetalles() {
  const nombre = inputNombre.value.trim();
  if (nombre === "") return;

  nombreTemp = nombre;
  objetoEncontrado = buscarObjeto(nombre);
  nombreSeleccionadoModal.textContent = nombre.toLowerCase();

  // si ya existe, ocultamos los campos de descripcion y maxStack, sino los mostramos para que el usuario los rellene
  camposObjetoNuevo.hidden = objetoEncontrado !== null;
  pasoNombre.hidden = true;
  pasoDetalles.hidden = false;
  validarPasoDetalles();
}

// funcion para validar los campos del paso de detalles
function validarPasoDetalles() {
  const cantidad = Number(inputCantidad.value);
  // validamos que la cantidad sea un numero entero positivo
  const cantidadValida = inputCantidad.value.trim() !== "" && Number.isInteger(cantidad) && cantidad > 0;

  // si el objeto ya existe, solo validamos la cantidad, sino validamos todos los campos
  if (objetoEncontrado !== null) {
    btnConfirmarAnadir.disabled = !cantidadValida;
  } else {
    const descValida = inputDescripcion.value.trim() !== "";
    const maxStack = Number(inputMaxStack.value);
    const maxValido = inputMaxStack.value.trim() !== "" && Number.isInteger(maxStack) && maxStack > 0;
    btnConfirmarAnadir.disabled = !(cantidadValida && descValida && maxValido);
  }
}

// se ejecuta al enviar el formulario del dialogo añadir, añadiendo el objeto al inventario y cerrando el dialogo
function procesarAnadir(event) {
  event.preventDefault();

  const cantidad = Number(inputCantidad.value);
  let descripcion = "";
  let maxStack = 64;

  // cogemos lso datos del objeto y si no existe, lo de los inputs del dialogo
  if (objetoEncontrado !== null) {
    descripcion = objetoEncontrado.description;
    maxStack = objetoEncontrado.maxStack;
  } else {
    descripcion = inputDescripcion.value.trim();
    maxStack = Number(inputMaxStack.value);
  }

  const sobrantes = addItem(nombreTemp, descripcion, cantidad, maxStack);
  dialogAnadir.close();

  // limpiamos la seleccion y deshabilitamos el boton de eliminar, ya que el inventario ha cambiado
  casillaSeleccionada = null;
  //btnAbrirEliminar.disabled = true;

  let mensaje = "Se ha añadido " + nombreTemp.toLowerCase() + " al inventario.";
  if (sobrantes > 0) {
    mensaje = "Inventario lleno: quedaron " + sobrantes + " unidades de " + nombreTemp.toLowerCase() + " sin colocar.";
  }

  guardarEnServidor(mensaje);
}

// eventos del dialogo añadir
btnAbrirAnadir.addEventListener("click", abrirDialogAñadir);
btnCancelar1.addEventListener("click", () => dialogAnadir.close());
btnCancelar2.addEventListener("click", () => dialogAnadir.close());
inputNombre.addEventListener("input", validarPasoNombre);
btnContinuar.addEventListener("click", avanzarPasoDetalles);

inputDescripcion.addEventListener("input", validarPasoDetalles);
inputMaxStack.addEventListener("input", validarPasoDetalles);
inputCantidad.addEventListener("input", validarPasoDetalles);
formAnadir.addEventListener("submit", procesarAnadir);

// arranque de la aplicacion, cargando el inventario desde el servidor
cargarInventario()