"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pessoa_1 = require("./pessoa");
const conta_1 = require("./conta");
const p1 = new pessoa_1.Pessoa("Samuel", 21);
p1.apresentar();
const c1 = new conta_1.Conta(1000);
console.log(`Saldo: ` + c1.getSaldo());
c1.depositar(500);
c1.sacar(200);
console.log(`Saldo: ` + c1.getSaldo());
//# sourceMappingURL=main.js.map