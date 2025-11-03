"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Veterinario = void 0;
class Veterinario {
    nome;
    crm;
    constructor(nome, crm) {
        this.nome = nome;
        this.crm = crm;
    }
    getNome() {
        return this.nome;
    }
    setNome(nome) {
        this.nome = nome;
    }
    getCrm() {
        return this.crm;
    }
    setCrm(crm) {
        this.crm = crm;
    }
    consultarPet(petNome) {
        console.log(`Veterinário ${this.nome} está consultando ${petNome}.`);
    }
}
exports.Veterinario = Veterinario;
//# sourceMappingURL=Veterianrio.js.map