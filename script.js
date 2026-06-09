/**
 * script.js
 * ============================================
 * Lógica da página inicial (index.html).
 * Exibe o ranking resumido das turmas.
 * Depende de: storage.js
 * ============================================
 */

const rankingPreview = document.getElementById('rankingPreview');
const medals = ['🥇', '🥈', '🥉'];

/**
 * Renderiza o TOP 3 de turmas na seção da página inicial.
 */
function renderRankingPreview() {
  const ranking = calcularRanking().slice(0, 3);

  if (ranking.length === 0) {
    rankingPreview.innerHTML = '<p class="empty-msg">Nenhum participante ainda. Seja o primeiro! 🚀</p>';
    return;
  }

  const maxTotal = ranking[0].total;
  rankingPreview.innerHTML = '';

  ranking.forEach((item, i) => {
    const pct = Math.round((item.total / maxTotal) * 100);
    const div = document.createElement('div');
    div.className = `podio-item podio-item--${i + 1}`;
    div.innerHTML = `
      <span class="podio-medal">${medals[i]}</span>
      <div class="podio-info">
        <div class="podio-turma">Turma ${item.turma}</div>
        <div class="podio-pts">${item.total} pts · ${item.quantidade} participante(s)</div>
      </div>
      <div class="podio-barra-wrap">
        <div class="podio-barra-fill" style="width:${pct}%"></div>
      </div>
    `;
    rankingPreview.appendChild(div);
  });
}

// Inicializar ao carregar a página
renderRankingPreview();