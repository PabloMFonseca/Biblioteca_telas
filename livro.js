

document.querySelector('.cadastro').addEventListener('submit', async e => {
  e.preventDefault();
  const titulo = document.getElementById('titulo').value;
  const autor = document.getElementById('autor').value;
  const categoria = document.getElementById('categoria').value;
  const ano_publicacao = document.getElementById('ano').value;

  const res = await fetch('/api/livro', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ titulo, autor, categoria, ano_publicacao })
  });

  const data = await res.json();
  alert(res.ok ? 'Livro cadastrado com sucesso!' : `Erro: ${data.error}`);
});