"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pet = void 0;
const Animal_js_1 = require("../Animal.js");
class Pet extends Animal_js_1.Animal {
    dono;
    constructor(nome, idade, tipo, dono) {
        super(nome, idade, tipo);
        this.dono = dono;
    }
    getDono() {
        return this.dono;
    }
    setDono(dono) {
        this.dono = dono;
    }
    // sobrescrevendo método (polimorfismo)
    emitirSom() {
        console.log(`${this.getNome()} está emitindo seu som de animal de estimação!`);
    }
}
exports.Pet = Pet;
//# sourceMappingURL=Pet.js.map