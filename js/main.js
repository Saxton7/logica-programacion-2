function convertir(){

let valor = document.getElementById("tempInput").value;
let celsius = Number(valor);

if (isNaN(celsius)) {
    alert("Error: Debes ingresar un número válido.");
    return;  // Detiene la función
} // if 

let kelvin = celsius + 273.15;
let fahrenheit = (celsius * 9/5) + 32;

document.getElementById("kelvin").textContent = "Grados Kelvin: " + kelvin.toFixed(2);
document.getElementById("fahrenheit").textContent = "Grados Fahrenheit: " + fahrenheit.toFixed(2);

console.log("Kelvin: ",kelvin);
console.log("Fahrenheit: ",fahrenheit);

}//convertir


