
document.querySelector('.emprestimo').addEventListener('submit', async e => {
  e.preventDefault();
  const data_emprestimo = document.getElementById('dataEmprestimo').value;
  const data_prevista_devolucao = document.getElementById('dataDevolucao').value;
  const id_usuario = document.getElementById('usuario').value;
  const id_livro = document.getElementById('livro').value;

  const res = await fetch('/api/emprestimo', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ id_usuario, id_livro, data_emprestimo, data_prevista_devolucao })
  });

  const data = await res.json();
  alert(res.ok ? 'Empréstimo registrado com sucesso!' : `Erro: ${data.error}`);
});