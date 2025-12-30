const API = 'SUA_URL_DO_WEBAPP';

function go(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');

  if (id === 'dashboard') loadDashboard();
}

function salvar() {
  fetch(API, {
    method: 'POST',
    body: JSON.stringify({
      action: 'salvarPartida',
      payload: {
        data: new Date(),
        jogador: jogador.value,
        vitoria: vitoria.checked
      }
    })
  }).then(() => go('home'));
}

function loadDashboard() {
  fetch(API + '?action=dashboard')
    .then(r => r.json())
    .then(d => {
      render('global', d.global, ['jogador', 'vitorias']);
      render('mensal', d.mensal, ['jogador', 'vitorias']);
      render('performance', d.performance, ['jogador', 'performance']);
    });
}

function render(id, data, cols) {
  let html = '<tr>' + cols.map(c=>`<th>${c}</th>`).join('') + '</tr>';
  data.forEach(r => {
    html += '<tr>' + cols.map(c=>`<td>${r[c]}</td>`).join('') + '</tr>';
  });
  document.getElementById(id).innerHTML = html;
}
