"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Clinica_1 = require("./models/Clinica");
const Pet_js_1 = require("./models/Pet.js");
const Veterianrio_js_1 = require("./models/Veterianrio.js");
const TypeAnimal_js_1 = require("./TypeAnimal.js");
// Criando clínica
const clinica = new Clinica_1.Clinica("Clinica Genérica");
// Criando pets
const pet1 = new Pet_js_1.Pet("Rex", 5, TypeAnimal_js_1.TipoAnimal.Cachorro, "João");
const pet2 = new Pet_js_1.Pet("Mimi", 3, TypeAnimal_js_1.TipoAnimal.Gato, "Ana");
// Criando veterinários
const vet1 = new Veterianrio_js_1.Veterinario("Dr. Carlos", "CRM1234");
// Adicionando à clínica
clinica.adicionarPet(pet1);
clinica.adicionarPet(pet2);
clinica.adicionarVeterinario(vet1);
// Testando métodos
clinica.listarPets();
clinica.listarVeterinarios();
Clinica_1.Clinica.getTotalAnimais(); // Pertence a classe
pet1.emitirSom();
vet1.consultarPet(pet1.getNome());
//# sourceMappingURL=main.js.map