/**
 * ranking.js
 * ============================================
 * Lógica da página de ranking completo (ranking.html).
 * Exibe estatísticas, pódio de turmas e tabela individual.
 * Depende de: storage.js
 * ============================================
 */

// ── ELEMENTOS DOM ─────────────────────────────────────
const statTotal      = document.getElementById('statTotal');
const statMedia      = document.getElementById('statMedia');
const statMelhorTurma = document.getElementById('statMelhorTurma');
const statMelhorPontos = document.getElementById('statMelhorPontos');

const podioGrid      = document.getElementById('podioGrid');
const rankingTbody   = document.getElementById('rankingTbody');
const filtroPorTurma = document.getElementById('filtroPorTurma');

const btnLimpar          = document.getElementById('btnLimpar');
const btnCancelar        = document.getElementById('btnCancelar');
const btnConfirmarLimpar = document.getElementById('btnConfirmarLimpar');
const modalOverlay       = document.getElementById('modalOverlay');

const medals = ['🥇', '🥈', '🥉'];

// ── MAPEAMENTO DE NÍVEIS → BADGE ──────────────────────
const BADGE_MAP = {
  'Forte Senso de Pertencimento': 'forte',
  'Pertencimento Moderado':        'moderado',
  'Baixo Pertencimento':           'baixo',
  'Muito Baixo Pertencimento':     'muito-baixo',
};

// ── RENDERIZAR ESTATÍSTICAS ───────────────────────────

/**
 * Atualiza os cards de estatísticas.
 */
function renderStats() {
  const lista   = listarParticipantes();
  const melhor  = melhorPontuacao();

  statTotal.textContent       = lista.length;
  statMedia.textContent       = calcularMedia();
  statMelhorTurma.textContent = melhorTurma();
  statMelhorPontos.textContent = melhor ? melhor.pontuacao : 0;
}

// ── RENDERIZAR PÓDIO ──────────────────────────────────

/**
 * Renderiza o TOP 3 de turmas no pódio.
 */
function renderPodio() {
  const ranking = calcularRanking().slice(0, 3);

  if (ranking.length === 0) {
    podioGrid.innerHTML = '<p class="empty-msg">Nenhum dado ainda. Realize o quiz primeiro!</p>';
    return;
  }

  const maxTotal = ranking[0].total;
  podioGrid.innerHTML = '';

  ranking.forEach((item, i) => {
    const pct = Math.round((item.total / maxTotal) * 100);
    const div = document.createElement('div');
    div.className = `podio-item podio-item--${i + 1}`;
    div.innerHTML = `
      <span class="podio-medal">${medals[i]}</span>
      <div class="podio-info">
        <div class="podio-turma">Turma ${item.turma}</div>
        <div class="podio-pts">
          ${item.total} pts · ${item.quantidade} aluno(s) · média ${item.media}
        </div>
      </div>
      <div class="podio-barra-wrap">
        <div class="podio-barra-fill" style="width:${pct}%"></div>
      </div>
    `;
    podioGrid.appendChild(div);
  });
}

// ── RENDERIZAR TABELA ─────────────────────────────────

/**
 * Renderiza a tabela de participantes, com filtro opcional.
 * @param {string} turmaSelecionada
 */
function renderTabela(turmaSelecionada = '') {
  const lista = rankingIndividual(turmaSelecionada);

  if (lista.length === 0) {
    rankingTbody.innerHTML = `
      <tr>
        <td colspan="6" class="empty-msg">
          ${turmaSelecionada
            ? `Nenhum participante da turma ${turmaSelecionada}.`
            : 'Nenhum participante ainda.'}
        </td>
      </tr>
    `;
    return;
  }

  rankingTbody.innerHTML = '';

  lista.forEach((p, i) => {
    const pos     = i + 1;
    const badge   = BADGE_MAP[p.nivel] || 'moderado';
    const data    = new Date(p.data).toLocaleDateString('pt-BR', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });

    const posClass = pos <= 3 ? `pos-${pos}` : '';

    const tr = document.createElement('tr');
    tr.className = posClass;
    tr.innerHTML = `
      <td><strong>${pos <= 3 ? medals[pos - 1] : pos}º</strong></td>
      <td>${escaparHTML(p.nome)}</td>
      <td>${p.turma}</td>
      <td><strong>${p.pontuacao}</strong></td>
      <td>
        <span class="nivel-badge nivel-badge--${badge}">
          ${p.nivel}
        </span>
      </td>
      <td>${data}</td>
    `;
    rankingTbody.appendChild(tr);
  });
}

// ── FILTRO DE TURMAS ──────────────────────────────────

/**
 * Popula o select de filtro com as turmas disponíveis.
 */
function popularFiltro() {
  const turmas = turmasUnicas();
  filtroPorTurma.innerHTML = '<option value="">Todas</option>';
  turmas.forEach(t => {
    const opt = document.createElement('option');
    opt.value       = t;
    opt.textContent = t;
    filtroPorTurma.appendChild(opt);
  });
}

filtroPorTurma.addEventListener('change', () => {
  renderTabela(filtroPorTurma.value);
});

// ── MODAL LIMPAR ──────────────────────────────────────
btnLimpar.addEventListener('click', () => {
  modalOverlay.classList.add('open');
  modalOverlay.setAttribute('aria-hidden', 'false');
});

btnCancelar.addEventListener('click', fecharModal);
modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) fecharModal();
});

btnConfirmarLimpar.addEventListener('click', () => {
  limparParticipantes();
  fecharModal();
  inicializar();
});

function fecharModal() {
  modalOverlay.classList.remove('open');
  modalOverlay.setAttribute('aria-hidden', 'true');
}

// ── UTILITÁRIO ────────────────────────────────────────

/**
 * Escapa caracteres HTML para evitar XSS.
 * @param {string} str
 * @returns {string}
 */
function escaparHTML(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

// ── INICIALIZAR ───────────────────────────────────────

/**
 * Inicializa (ou re-inicializa) todos os componentes da página.
 */
function inicializar() {
  renderStats();
  renderPodio();
  popularFiltro();
  renderTabela(filtroPorTurma.value);
}

inicializar();