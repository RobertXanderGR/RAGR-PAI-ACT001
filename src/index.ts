import { Tamagochi } from "./Tamagochi";
const tamagochi = new Tamagochi("Felipe");

tamagochi.mostrarEstado();
console.log("\n--- Ciclo de vida normal ---");
tamagochi.jugar();
tamagochi.comer("manzana");
tamagochi.dormir();
tamagochi.mostrarEstado();

console.log("\n--- Evento de veneno ---");
tamagochi.comer("veneno");
tamagochi.jugar(); 
tamagochi.dormir(); 
tamagochi.mostrarEstado(); 