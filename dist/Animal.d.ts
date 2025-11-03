import { TipoAnimal } from "./TypeAnimal";
export declare class Animal {
    private nome;
    private idade;
    private tipo;
    constructor(nome: string, idade: number, tipo: TipoAnimal);
    getNome(): string;
    setNome(nome: string): void;
    getIdade(): number;
    setIdade(idade: number): void;
    getTipo(): TipoAnimal;
    setTipo(tipo: TipoAnimal): void;
    emitirSom(): void;
}
//# sourceMappingURL=Animal.d.ts.map