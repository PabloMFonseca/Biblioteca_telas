
async function carregar(status) {
  const res = await fetch(`/api/emprestimos/${status}`);
  const data = await res.json();
  const container = document.getElementById('emprestimos');

  if (!data.length) {
    container.innerHTML = `<p>Nenhum empréstimo com status ${status}</p>`;
    return;
  }

  container.innerHTML = data.map(e => `
    <div>
      <p><strong>${e.usuario}</strong> - <em>${e.livro}</em></p>
      <p>Empréstimo: ${e.data_emprestimo} | Devolução: ${e.data_prevista_devolucao}</p>
      <p>Status: ${e.status}</p>
      <button onclick="alterarStatus(${e.id_emprestimo}, 'Devolvido')">Devolver</button>
      <button onclick="alterarStatus(${e.id_emprestimo}, 'Atrasado')">Atrasar</button>
      <button onclick="excluirEmprestimo(${e.id_emprestimo})">Excluir</button>
      <hr/>
    </div>
  `).join('');
}

async function alterarStatus(id, status) {
  await fetch(`/api/emprestimo/${id}/status`, {
    method: 'PUT',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ status })
  });
  carregar('Ativo');
}

async