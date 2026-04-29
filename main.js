let fila = JSON.parse(localStorage.getItem("filaUPA")) || [];

// Salvar no localStorage
function salvarFila() {
  localStorage.setItem("filaUPA", JSON.stringify(fila));
}

// Atualizar tela
function atualizarFila() {
  const lista = document.getElementById("fila");
  const contador = document.getElementById("contador");

  lista.innerHTML = "";

  // Ordenar por prioridade
  fila.sort((a, b) => {
    const prioridade = { vermelha: 1, amarela: 2, verde: 3 };
    return prioridade[a.prioridade] - prioridade[b.prioridade];
  });

  fila.forEach((paciente, index) => {
    const li = document.createElement("li");
    li.className = paciente.prioridade;

    li.innerHTML = `
      <div class="card">
        <span>
          <strong>${paciente.nome}</strong> - ${paciente.idade} anos <br>
          Sintoma: ${paciente.sintoma} <br>
          Chegada: ${paciente.horario}
        </span>
        <div>
          <button onclick="editarPaciente(${index})">✏️</button>
          <button onclick="removerPaciente(${index})">❌</button>
        </div>
      </div>
    `;

    lista.appendChild(li);
  });

  contador.textContent = fila.length;
}

// Adicionar paciente
function adicionarPaciente() {
  const nome = document.getElementById("nome").value;
  const idade = document.getElementById("idade").value;
  const sintoma = document.getElementById("sintoma").value;
  const prioridade = document.getElementById("prioridade").value;

  if (!nome || !idade || !sintoma) {
    alert("Preencha todos os campos!");
    return;
  }

  const horario = new Date().toLocaleTimeString();

  fila.push({ nome, idade, sintoma, prioridade, horario });

  salvarFila();
  atualizarFila();

  document.getElementById("nome").value = "";
  document.getElementById("idade").value = "";
  document.getElementById("sintoma").value = "";
}

// Chamar próximo paciente
function chamarPaciente() {
  if (fila.length === 0) {
    alert("Fila vazia!");
    return;
  }

  // Já está ordenado, então remove o primeiro
  const paciente = fila.shift();

  alert(`Chamando: ${paciente.nome}`);

  salvarFila();
  atualizarFila();
}

// Remover paciente
function removerPaciente(index) {
  fila.splice(index, 1);
  salvarFila();
  atualizarFila();
}

// Editar paciente
function editarPaciente(index) {
  const paciente = fila[index];

  const novoNome = prompt("Nome:", paciente.nome);
  const novaIdade = prompt("Idade:", paciente.idade);
  const novoSintoma = prompt("Sintoma:", paciente.sintoma);

  if (novoNome && novaIdade && novoSintoma) {
    fila[index].nome = novoNome;
    fila[index].idade = novaIdade;
    fila[index].sintoma = novoSintoma;

    salvarFila();
    atualizarFila();
  }
}

// Limpar fila
function limparFila() {
  if (confirm("Deseja limpar toda a fila?")) {
    fila = [];
    salvarFila();
    atualizarFila();
  }
}

// Inicializar
atualizarFila();