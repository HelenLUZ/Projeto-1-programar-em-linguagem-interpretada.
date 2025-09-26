// Lista de usuários (exemplos)
const usuarios = [
  { name: "Helen Pereira", email: "helen@email.com", password: "12345", cpf: "111.222.333-44" },
  { name: "João Silva",   email: "joao@email.com",  password: "senha123", cpf: "555.666.777-88" },
  { name: "Maria Oliveira",email: "maria@email.com",password: "maria2025", cpf: "999.888.777-66" }
];

const form = document.getElementById("loginForm");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("password").value;

  const usuarioEncontrado = usuarios.find(
    user => user.email === email && user.password === senha
  );

  if (usuarioEncontrado) {
    mensagem.textContent = `Usuário logado com sucesso! Bem-vindo(a), ${usuarioEncontrado.name}.`;
    mensagem.className = "sucesso";
    form.reset(); // limpa os campos
  } else {
    mensagem.textContent = "Credenciais inválidas";
    mensagem.className = "erro";
  }
});
