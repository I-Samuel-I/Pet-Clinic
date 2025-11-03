import { TipoAnimal } from "./TypeAnimal";

export class Animal {
    
    private nome: string;
    private idade: number;
    private tipo: TipoAnimal;

    constructor(nome: string, idade: number, tipo: TipoAnimal) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    // getters e setters
    public getNome(): string {
        return this.nome;
    }

    public setNome(nome: string): void {
        this.nome = nome;
    }

    public getIdade(): number {
        return this.idade;
    }

    public setIdade(idade: number): void {
        this.idade = idade;
    }

    public getTipo(): TipoAnimal {
        return this.tipo;
    }

    public setTipo(tipo: TipoAnimal): void {
        this.tipo = tipo;
    }

    // método polimórfico 
    public emitirSom(): void {
        console.log(`${this.nome} está fazendo um som genérico.`);
    }


}
