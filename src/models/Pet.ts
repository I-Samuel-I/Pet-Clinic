import { Animal } from "../Animal.js";

export class Pet extends Animal {
    private dono: string;

    constructor(nome: string, idade: number, tipo: any, dono: string) {
        super(nome, idade, tipo);
        this.dono = dono;
    }

    public getDono(): string {
        return this.dono;
    }

    public setDono(dono: string): void {
        this.dono = dono;
    }

    // sobrescrevendo método (polimorfismo)
    public emitirSom(): void {
        console.log(`${this.getNome()} está emitindo seu som de animal de estimação!`);
    }
}
