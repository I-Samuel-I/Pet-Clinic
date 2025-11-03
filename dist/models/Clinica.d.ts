import { Pet } from "./Pet.js";
import { Veterinario } from "./Veterianrio.js";
export declare class Clinica {
    private nome;
    private pets;
    private veterinarios;
    private static contadorAnimal;
    constructor(nome: string);
    adicionarPet(pet: Pet): void;
    adicionarVeterinario(pet: Veterinario): void;
    listarPets(): void;
    listarVeterinarios(): void;
    static getTotalAnimais(): void;
}
//# sourceMappingURL=Clinica.d.ts.map