const button = document.getElementById("add");
const quantity = document.getElementById("quantity");


async function updateQuantity(method){
    const response=await fetch("/inventario", {})
    if (!response) throw new Error("No se pudo actualizar");
    const invenntary = await response.json();
    quantity.textContent=invenntary.piedras;
}
async function init() {
    try {
        await updateQuantity()
    } catch (error) {
        
    }
    
}

button.addEventListener("click", () => {
    const total = Number(quantity.textContent) + 1;
    quantity.textContent = total;
});

console.log("xd");

