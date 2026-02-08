export class Tamagochi {
    private nombre: string;
    private hambre: number;
    private energia: number;
    private estadoAnimo: "feliz" | "normal" | "triste" | "cansado" | "muerto";
    private vivo: boolean;

    constructor(nombre: string) {
        this.nombre = nombre;
        this.hambre = 50; 
        this.energia = 100; 
        this.estadoAnimo = "normal";
        this.vivo = true;
    }

    public comer(comida: string): void {
        if (!this.vivo) {
            console.log(`${this.nombre} no puede comer porque está muerto.`);
            return;
        }

        if (comida.toLowerCase() === "veneno") {
            this.vivo = false;
            this.hambre = 0;
            this.energia = 0;
            this.actualizarEstado();
            console.log(`${this.nombre} comió veneno y ha muerto. ☠️`);
            return;
        }

        this.hambre -= 20;
        if (this.hambre < 0) this.hambre = 0;
        
        this.actualizarEstado();
        console.log(`${this.nombre} comió ${comida}.`);
    }

    public dormir(): void {
        if (!this.vivo) {
            console.log(`${this.nombre} no puede dormir porque está muerto.`);
            return;
        }
        this.energia += 20;
        if (this.energia > 100) this.energia = 100;
        this.actualizarEstado();
        console.log(`${this.nombre} durmió y recuperó energía.`);
    }

    public jugar(): void {
        if (!this.vivo) {
            console.log(`${this.nombre} no puede jugar porque está muerto.`);
            return;
        }
        this.hambre += 10;
        this.energia -= 10;

        if (this.hambre > 100) this.hambre = 100;
        if (this.energia < 0) this.energia = 0;
        
        this.actualizarEstado();
        console.log(`${this.nombre} jugó un rato.`);
    }

    public mostrarEstado(): void {
        console.log(`--- Estado de ${this.nombre} ---`);
        console.log(`Hambre: ${this.hambre}`);
        console.log(`Energía: ${this.energia}`);
        console.log(`Estado de ánimo: ${this.estadoAnimo}`);
        console.log(`Vivo: ${this.vivo}`);
        console.log("--------------------------");
    }

    private actualizarEstado(): void {
        if (!this.vivo) {
            this.estadoAnimo = "muerto";
            return;
        }

        if (this.energia <= 20) {
            this.estadoAnimo = "cansado";
        } else if (this.hambre >= 80) {
            this.estadoAnimo = "triste"; 
        } else if (this.hambre < 20 && this.energia > 80) {
            this.estadoAnimo = "feliz";
        } else {
            this.estadoAnimo = "normal";
        }
    }
}