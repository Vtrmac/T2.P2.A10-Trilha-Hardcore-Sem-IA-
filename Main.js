
import TorreDeControle from "Torre.js";


const torreGeral = new TorreDeControle();
const torreEmergencia = new TorreDeControle();

console.log("As torres são idênticas?", torreGeral === torreEmergencia); // Deve imprimir: true


document.getElementById("btnPousoGeral")?.addEventListener("click", () => {
    console.log(torreGeral.autorizarPouso("G3-100"));
});

document.getElementById("btnPousoEmergencia")?.addEventListener("click", () => {
    console.log(torreEmergencia.autorizarPouso("AZ-999"));
});