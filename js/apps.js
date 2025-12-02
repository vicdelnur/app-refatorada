import { Usuario } from "./classes.js";
import { calcularMedia, encontrarUsuario, renderLista } from "./utils.js";

const form = document.querySelector("#form");
const inputNome = document.querySelector("#nome");
const inputIdade = document.querySelector("#idade");
const listaElement = document.querySelector("#lista");

let usuarios = [];

// Captura de evento com addEventListener
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = inputNome.value.trim();
  const idade = Number(inputIdade.value);

  if (!nome || idade <= 0) {
    alert("Preencha os dados corretamente.");
    return;
  }

  const novoUsuario = new Usuario(nome, idade);
  usuarios.push(novoUsuario);

  atualizarInterface();

  // Limpar inputs
  inputNome.value = "";
  inputIdade.value = "";
});

function atualizarInterface() {
  // Renderizar lista
  renderLista(listaElement, usuarios);

  // Exemplo de uso de reduce
  const media = calcularMedia(usuarios);
  console.log("Idade média:", media);

  // Exemplo de uso de find
  console.log("Primeiro usuário:", encontrarUsuario(usuarios, usuarios[0]?.id));
}
