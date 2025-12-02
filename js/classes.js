// Classe principal
export class Usuario {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
    this.id = Date.now();
  }
}
