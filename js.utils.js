// Função pura para criar usuário
export const criarUsuario = (nome, idade) => new Usuario(nome, idade);

// Calcular idade média (reduce)
export const calcularMedia = (lista) => {
  if (lista.length === 0) return 0;

  const total = lista.reduce((acc, usuario) => acc + usuario.idade, 0);
  return (total / lista.length).toFixed(1);
};

// Encontrar usuário específico (find)
export const encontrarUsuario = (lista, id) =>
  lista.find(usuario => usuario.id === id);

// Renderizar lista no DOM
export const renderLista = (elemento, lista) => {
  elemento.innerHTML = lista
    .map(user => `<li>${user.nome} (${user.idade} anos)</li>`)
    .join("");
};
