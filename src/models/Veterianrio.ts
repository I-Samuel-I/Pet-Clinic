export class Veterinario {
    private nome: string;
    private crm: string;

    constructor(nome: string, crm: string) {
        this.nome = nome;
        this.crm = crm;
    }

    public getNome(): string {
        return this.nome;
    }

    public setNome(nome: string): void {
        this.nome = nome;
    }

    public getCrm(): string {
        return this.crm;
    }

    public setCrm(crm: string): void {
        this.crm = crm;
    }

    public consultarPet(petNome: string): void {
        console.log(`Veterinário ${this.nome} está consultando ${petNome}.`);
    }
}
