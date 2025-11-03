import { Pet } from "./Pet.js";
import { Veterinario } from "./Veterianrio.js";

export class Clinica {
  private nome: string;
  private pets: Pet[] = []; // array de Pets
  private veterinarios: Veterinario[] = []; // array de Veterinários
  private static contadorAnimal: number = 0;

  constructor(nome: string) {
    this.nome = nome;
  }

  public adicionarPet(pet: Pet): void {
    try {
      if (pet.getIdade() <= 0) {
        throw new Error(
          `[ERRO DE VALIDAÇÃO] Pet ${pet.getNome()}: Não é possível adicionar um pet com idade 0 ou negativa!`
        );
      }
      this.pets.push(pet);
      Clinica.contadorAnimal++; // Precisa ser acessado pelo nome da classe, diferente do java.
    } catch (error) {
      console.error(error);
    }
   
  }

  public adicionarVeterinario(pet: Veterinario): void {
    this.veterinarios.push(pet);
  }

  public listarPets(): void {
    console.log(`Pets da clínica ${this.nome}:`);
    this.pets.forEach((p) =>
      console.log(`- ${p.getNome()} (Dono: ${p.getDono()})`)
    );
  }

  public listarVeterinarios(): void {
    console.log(`Veterinários da clínica ${this.nome}:`);
    this.veterinarios.forEach((v) => console.log(`- ${v.getNome()}`));
  }
  public static getTotalAnimais(): void {
    console.log("Total de animais: " + this.contadorAnimal);
  }
}
