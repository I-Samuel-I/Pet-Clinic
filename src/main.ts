import { Clinica } from "./models/Clinica";
import { Pet } from "./models/Pet.js";
import { Veterinario } from "./models/Veterianrio.js";
import { TipoAnimal } from "./TypeAnimal.js";

// Criando clínica
const clinica = new Clinica("Clinica Genérica");

// Criando pets
const pet1 = new Pet("Rex", 5, TipoAnimal.Cachorro, "João");
const pet2 = new Pet("Mimi", 3, TipoAnimal.Gato, "Ana");

// Criando veterinários
const vet1 = new Veterinario("Dr. Carlos", "CRM1234");

// Adicionando à clínica
clinica.adicionarPet(pet1);
clinica.adicionarPet(pet2);
clinica.adicionarVeterinario(vet1);

// Testando métodos
clinica.listarPets();
clinica.listarVeterinarios();
Clinica.getTotalAnimais(); // Pertence a classe
pet1.emitirSom();
vet1.consultarPet(pet1.getNome());
