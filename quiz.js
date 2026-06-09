/**
 * quiz.js
 * ============================================
 * Lógica completa do Quiz do Pertencimento.
 * Gerencia: cadastro → perguntas → resultado.
 * Depende de: storage.js
 * ============================================
 */

// ── PERGUNTAS ─────────────────────────────────────────
const PERGUNTAS = [
  {
    texto: 'Quando você entra na escola, como se sente em relação ao ambiente?',
    opcoes: [
      { texto: 'Me sinto completamente em casa aqui',          valor: 100 },
      { texto: 'Geralmente me sinto bem, com algumas exceções', valor: 70  },
      { texto: 'Às vezes me sinto bem, às vezes não',           valor: 40  },
      { texto: 'Raramente me sinto confortável aqui',           valor: 10  },
    ]
  },
  {
    texto: 'Com que frequência você se sente incluído(a) nas atividades da turma?',
    opcoes: [
      { texto: 'Sempre, faço parte de tudo',                   valor: 100 },
      { texto: 'Na maioria das vezes sim',                     valor: 70  },
      { texto: 'Depende do dia e da atividade',                valor: 40  },
      { texto: 'Quase nunca me sinto incluído(a)',             valor: 10  },
    ]
  },
  {
    texto: 'Você sente que os professores se importam com você como pessoa?',
    opcoes: [
      { texto: 'Sim, claramente se importam',                  valor: 100 },
      { texto: 'A maioria sim, alguns nem tanto',              valor: 70  },
      { texto: 'Poucos professores me percebem de verdade',    valor: 40  },
      { texto: 'Não sinto esse cuidado',                       valor: 10  },
    ]
  },
  {
    texto: 'Como você se sente ao expressar sua opinião em sala de aula?',
    opcoes: [
      { texto: 'Muito à vontade, minha voz é respeitada',      valor: 100 },
      { texto: 'Na maioria das vezes me sinto ouvido(a)',       valor: 70  },
      { texto: 'Com certo receio, mas às vezes falo',           valor: 40  },
      { texto: 'Prefiro ficar calado(a), não me sinto seguro(a)', valor: 10 },
    ]
  },
  {
    texto: 'Você tem amizades genuínas dentro da escola?',
    opcoes: [
      { texto: 'Sim, tenho amigos de verdade aqui',            valor: 100 },
      { texto: 'Algumas amizades, mas poderia ser melhor',      valor: 70  },
      { texto: 'Tenho colegas, mas amigos de verdade não',      valor: 40  },
      { texto: 'Me sinto bastante sozinho(a)',                  valor: 10  },
    ]
  },
  {
    texto: 'Você se sente seguro(a) no ambiente escolar (sem bullying ou exclusão)?',
    opcoes: [
      { texto: 'Sim, me sinto completamente seguro(a)',         valor: 100 },
      { texto: 'Em geral sim, mas já passei por situações ruins', valor: 70 },
      { texto: 'Às vezes me sinto desconfortável',              valor: 40  },
      { texto: 'Já sofri ou ainda sofro com isso',              valor: 10  },
    ]
  },
  {
    texto: 'Como você avalia a relação entre sua turma (união, respeito)?',
    opcoes: [
      { texto: 'Nossa turma é muito unida e respeitosa',        valor: 100 },
      { texto: 'Temos momentos bons, mas também conflitos',     valor: 70  },
      { texto: 'Falta bastante união na nossa turma',           valor: 40  },
      { texto: 'A turma é muito desunida ou tem muito conflito', valor: 10 },
    ]
  },
  {
    texto: 'A escola reconhece e valoriza suas qualidades e conquistas?',
    opcoes: [
      { texto: 'Sim, me sinto reconhecido(a) frequentemente',  valor: 100 },
      { texto: 'Às vezes sim, poderia ser mais frequente',      valor: 70  },
      { texto: 'Raramente me sinto reconhecido(a)',             valor: 40  },
      { texto: 'Nunca me sinto reconhecido(a) aqui',           valor: 10  },
    ]
  },
  {
    texto: 'Você sente que pode ser autêntico(a) — ser você mesmo(a) — na escola?',
    opcoes: [
      { texto: 'Completamente, sou eu mesmo(a) aqui',          valor: 100 },
      { texto: 'Na maioria do tempo sim',                      valor: 70  },
      { texto: 'Às vezes preciso me esconder um pouco',        valor: 40  },
      { texto: 'Sinto que preciso me fingir o tempo todo',     valor: 10  },
    ]
  },
  {
    texto: 'No geral, como você descreveria sua experiência de pertencer a esta escola?',
    opcoes: [
      { texto: 'Esta escola é parte importante de quem sou',   valor: 100 },
      { texto: 'Tenho boas lembranças e me sinto razoavelmente bem', valor: 70 },
      { texto: 'Poderia ser muito melhor',                     valor: 40  },
      { texto: 'Não me identifico com esta escola',            valor: 10  },
    ]
  }
];

// ── PERGUNTAS DE DEBATE ───────────────────────────────
const PERGUNTAS_DEBATE = [
  'O que a escola poderia fazer diferente para que você se sentisse mais pertencente?',
  'Existe um momento em que você se sentiu completamente excluído(a) aqui? O que aconteceu?',
  'Se você pudesse mudar uma coisa na cultura da sua turma, o que seria?',
  'Por que alguns alunos se sentem mais pertencentes do que outros na mesma escola?',
  'O que significa "pertencer" para você? A escola oferece isso?',
  'Quais espaços da escola te fazem sentir mais você mesmo(a)?',
  'Como a diversidade de perfis dentro da turma impacta o sentimento de pertencimento?',
  'Um professor já mudou a forma como você se sentia na escola? Como?',
];

// ── NÍVEIS ────────────────────────────────────────────
const NIVEIS = [
  { min: 85,  nivel: 'Forte Senso de Pertencimento',   emoji: '🌟', badge: 'forte'     },
  { min: 60,  nivel: 'Pertencimento Moderado',          emoji: '😊', badge: 'moderado'  },
  { min: 35,  nivel: 'Baixo Pertencimento',             emoji: '😐', badge: 'baixo'     },
  { min: 0,   nivel: 'Muito Baixo Pertencimento',       emoji: '😔', badge: 'muito-baixo' },
];

// ── ESTADO DO QUIZ ────────────────────────────────────
let estado = {
  nome:            '',
  turma:           '',
  quantidade:      10,
  perguntaAtual:   0,
  respostas:       [],   // array de valores (0–100) por pergunta
  pontuacao:       0,
  nivel:           '',
  emoji:           '',
};

// ── ELEMENTOS DO DOM ──────────────────────────────────
const screenCadastro  = document.getElementById('screenCadastro');
const screenPerguntas = document.getElementById('screenPerguntas');
const screenResultado = document.getElementById('screenResultado');

const formCadastro  = document.getElementById('formCadastro');
const inputNome     = document.getElementById('inputNome');
const inputTurma    = document.getElementById('inputTurma');
const inputQuantidade = document.getElementById('inputQuantidade');
const erroNome      = document.getElementById('erroNome');
const erroTurma     = document.getElementById('erroTurma');
const erroQuantidade = document.getElementById('erroQuantidade');

const progressFill  = document.getElementById('progressFill');
const progressLabel = document.getElementById('progressLabel');
const perguntaNumero = document.getElementById('perguntaNumero');
const perguntaTexto  = document.getElementById('perguntaTexto');
const opcoesGrid    = document.getElementById('opcoesGrid');
const btnAnterior   = document.getElementById('btnAnterior');
const btnProxima    = document.getElementById('btnProxima');

const resultadoEmoji      = document.getElementById('resultadoEmoji');
const resultadoNome       = document.getElementById('resultadoNome');
const resultadoTurma      = document.getElementById('resultadoTurma');
const resultadoPontos     = document.getElementById('resultadoPontos');
const resultadoBarraFill  = document.getElementById('resultadoBarraFill');
const resultadoNivel      = document.getElementById('resultadoNivel');
const debateQuote         = document.getElementById('debateQuote');
const resultadoRankingLista = document.getElementById('resultadoRankingLista');
const btnRefazer          = document.getElementById('btnRefazer');

// ── FUNÇÕES DE TELA ───────────────────────────────────

/**
 * Ativa uma tela e desativa as demais.
 * @param {HTMLElement} tela
 */
function mostrarTela(tela) {
  [screenCadastro, screenPerguntas, screenResultado].forEach(s => {
    s.classList.remove('active');
  });
  tela.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── CADASTRO ──────────────────────────────────────────

/**
 * Valida o formulário de cadastro.
 * @returns {boolean}
 */
function validarCadastro() {
  let valido = true;

  erroNome.textContent  = '';
  erroTurma.textContent = '';
  erroQuantidade.textContent = '';
  inputNome.classList.remove('error');
  inputTurma.classList.remove('error');
  inputQuantidade.classList.remove('error');

  const nome  = inputNome.value.trim();
  const turma = inputTurma.value;
  const quantidade = parseInt(inputQuantidade.value);

  if (!nome || nome.length < 2) {
    erroNome.textContent = 'Digite seu nome (mínimo 2 caracteres).';
    inputNome.classList.add('error');
    valido = false;
  }
  if (!turma) {
    erroTurma.textContent = 'Selecione sua turma.';
    inputTurma.classList.add('error');
    valido = false;
  }
  if (!quantidade || quantidade < 1 || quantidade > 10) {
    erroQuantidade.textContent = 'Digite um número entre 1 e 10.';
    inputQuantidade.classList.add('error');
    valido = false;
  }

  return valido;
}

// Submissão do formulário de cadastro
formCadastro.addEventListener('submit', e => {
  e.preventDefault();
  if (!validarCadastro()) return;

  estado.nome  = inputNome.value.trim();
  estado.turma = inputTurma.value;
  estado.quantidade = parseInt(inputQuantidade.value);
  estado.perguntaAtual = 0;
  estado.respostas     = [];

  mostrarTela(screenPerguntas);
  renderPergunta();
});

// ── PERGUNTAS ─────────────────────────────────────────

/**
 * Renderiza a pergunta atual na tela.
 */
function renderPergunta() {
  const idx      = estado.perguntaAtual;
  const pergunta = PERGUNTAS[idx];
  const total    = estado.quantidade;

  // Progresso
  const pct = Math.round(((idx) / total) * 100);
  progressFill.style.width  = `${pct}%`;
  progressLabel.textContent = `${idx + 1} / ${total}`;

  // Texto
  perguntaNumero.textContent = `Pergunta ${idx + 1}`;
  perguntaTexto.textContent  = pergunta.texto;

  // Opções
  opcoesGrid.innerHTML = '';
  pergunta.opcoes.forEach((opcao, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'opcao-btn';
    if (estado.respostas[idx] === opcao.valor) btn.classList.add('selecionada');

    btn.innerHTML = `
      <span class="opcao-circulo">
        <span class="opcao-circulo-inner"></span>
      </span>
      <span>${opcao.texto}</span>
    `;

    btn.addEventListener('click', () => selecionarOpcao(opcao.valor, btn));
    opcoesGrid.appendChild(btn);
  });

  // Botões de navegação
  btnAnterior.disabled = idx === 0;
  btnProxima.disabled  = estado.respostas[idx] === undefined;

  // Última pergunta
  btnProxima.textContent = idx === total - 1 ? 'Ver Resultado ✓' : 'Próxima →';
}

/**
 * Registra a opção selecionada pelo usuário.
 * @param {number} valor
 * @param {HTMLElement} btnClicado
 */
function selecionarOpcao(valor, btnClicado) {
  // Salvar resposta
  estado.respostas[estado.perguntaAtual] = valor;

  // Atualizar visual
  opcoesGrid.querySelectorAll('.opcao-btn').forEach(b => b.classList.remove('selecionada'));
  btnClicado.classList.add('selecionada');

  // Habilitar próxima
  btnProxima.disabled = false;
}

// Navegação — próxima
btnProxima.addEventListener('click', () => {
  if (estado.respostas[estado.perguntaAtual] === undefined) return;

  if (estado.perguntaAtual < estado.quantidade - 1) {
    estado.perguntaAtual++;
    renderPergunta();
  } else {
    finalizarQuiz();
  }
});

// Navegação — anterior
btnAnterior.addEventListener('click', () => {
  if (estado.perguntaAtual > 0) {
    estado.perguntaAtual--;
    renderPergunta();
  }
});

// ── FINALIZAR E RESULTADO ─────────────────────────────

/**
 * Calcula pontuação, determina nível e exibe resultado.
 */
function finalizarQuiz() {
  // Pontuação média (0–100)
  const soma  = estado.respostas.reduce((acc, v) => acc + v, 0);
  const media = Math.round(soma / estado.quantidade);
  estado.pontuacao = media;

  // Determinar nível
  const nivelObj = NIVEIS.find(n => media >= n.min);
  estado.nivel    = nivelObj.nivel;
  estado.emoji    = nivelObj.emoji;

  // Salvar no localStorage
  salvarParticipante({
    nome:      estado.nome,
    turma:     estado.turma,
    pontuacao: estado.pontuacao,
    nivel:     estado.nivel,
  });

  mostrarTela(screenResultado);
  renderResultado();
}

/**
 * Preenche a tela de resultado com os dados calculados.
 */
function renderResultado() {
  // Informações pessoais
  resultadoEmoji.textContent = estado.emoji;
  resultadoNome.textContent  = estado.nome;
  resultadoTurma.textContent = `Turma ${estado.turma}`;
  resultadoPontos.textContent = `${estado.pontuacao} pts`;

  // Barra animada (delay para o CSS animar)
  requestAnimationFrame(() => {
    setTimeout(() => {
      resultadoBarraFill.style.width = `${estado.pontuacao}%`;
    }, 100);
  });

  // Nível badge
  const nivelObj = NIVEIS.find(n => estado.pontuacao >= n.min);
  resultadoNivel.textContent  = estado.nivel;
  resultadoNivel.className    = `resultado-nivel-badge nivel-badge nivel-badge--${nivelObj.badge}`;

  // Pergunta de debate (sorteada aleatoriamente)
  const debateIdx = Math.floor(Math.random() * PERGUNTAS_DEBATE.length);
  debateQuote.textContent = PERGUNTAS_DEBATE[debateIdx];

  // Ranking das turmas
  renderRankingResultado();
}

/**
 * Renderiza o TOP 3 de turmas na tela de resultado.
 */
function renderRankingResultado() {
  const ranking = calcularRanking().slice(0, 3);
  const medals  = ['🥇', '🥈', '🥉'];
  const maxTotal = ranking.length > 0 ? ranking[0].total : 1;

  resultadoRankingLista.innerHTML = '';

  if (ranking.length === 0) {
    resultadoRankingLista.innerHTML = '<p class="empty-msg">Sem dados suficientes.</p>';
    return;
  }

  ranking.forEach((item, i) => {
    const pct = Math.round((item.total / maxTotal) * 100);
    const div = document.createElement('div');
    div.className = `podio-item podio-item--${i + 1}`;
    div.innerHTML = `
      <span class="podio-medal">${medals[i]}</span>
      <div class="podio-info">
        <div class="podio-turma">Turma ${item.turma}</div>
        <div class="podio-pts">${item.total} pts · ${item.quantidade} aluno(s)</div>
      </div>
      <div class="podio-barra-wrap">
        <div class="podio-barra-fill" style="width:${pct}%"></div>
      </div>
    `;
    resultadoRankingLista.appendChild(div);
  });
}

// Refazer quiz
btnRefazer.addEventListener('click', () => {
  estado = {
    nome: '', turma: '', quantidade: 10,
    perguntaAtual: 0, respostas: [],
    pontuacao: 0, nivel: '', emoji: '',
  };
  formCadastro.reset();
  inputQuantidade.value = '10';
  mostrarTela(screenCadastro);
});