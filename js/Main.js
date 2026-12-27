const nombres = ["randy", "Lucas", "Ana"]; 
function saludar(nombre) {
    console.log("hola " + nombre);
    
} 
for (let index = 0; index < nombres.length; index++) {
    const nombre = nombres[index];
    saludar(nombre);
}
console.log('Hola Randy, bienvenido a Buenavista');
console.log('Me llamo Lucas. Soy Lucas y vivo en Zacatecas');
console.log('Me llamo Ana. Soy Lucas y vivo en Monterrey');



