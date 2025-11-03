"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Clinica = void 0;
class Clinica {
    nome;
    pets = []; // array de Pets
    veterinarios = []; // array de Veterinários
    static contadorAnimal = 0;
    constructor(nome) {
        this.nome = nome;
    }
    adicionarPet(pet) {
        this.pets.push(pet);
        Clinica.contadorAnimal++; // Precisa ser acessado pelo nome da classe, diferente do java.
    }
    adicionarVeterinario(pet) {
        this.veterinarios.push(pet);
    }
    listarPets() {
        console.log(`Pets da clínica ${this.nome}:`);
        this.pets.forEach(p => console.log(`- ${p.getNome()} (Dono: ${p.getDono()})`));
    }
    listarVeterinarios() {
        console.log(`Veterinários da clínica ${this.nome}:`);
        this.veterinarios.forEach(v => console.log(`- ${v.getNome()}`));
    }
    static getTotalAnimais() {
        console.log("Total de animais: " + this.contadorAnimal);
    }
}
exports.Clinica = Clinica;
//# sourceMappingURL=Clinica.js.map