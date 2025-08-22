document.querySelector('.cadastro').addEventListener('submit', async e => {
  e.preventDefault();

  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;

  try {
    const res = await fetch('/api/usuario', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, email })
    });

    const data = await res.json();

    if (res.ok) {
      alert('Usuário cadastrado com sucesso!');
    } else {
      alert(`Erro: ${data.error || 'Não foi possível cadastrar.'}`);
    }
  } catch (err) {
    alert(`Erro de conexão: ${err.message}`);
  }
});
