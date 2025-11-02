"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pessoa = void 0;
class Pessoa {
    nome;
    idade;
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }
    apresentar() {
        console.log(`Olá, eu sou ${this.nome} e tenho ${this.idade} anos`);
    }
}
exports.Pessoa = Pessoa;
//# sourceMappingURL=pessoa.js.map