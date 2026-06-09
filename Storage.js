/**
 * storage.js
 * ============================================
 * Camada de persistência do Quiz do Pertencimento.
 * Toda comunicação com localStorage passa por aqui.
 * Nenhum outro arquivo acessa localStorage diretamente.
 * ============================================
 */

const STORAGE_KEY = 'quiz_pertencimento_participantes';

// ── Estrutura de um participante ──────────────────────
// {
//   nome:      string,
//   turma:     string,
//   pontuacao: number,
//   nivel:     string,
//   data:      string (ISO 8601)
// }

/**
 * Retorna todos os participantes salvos.
 * @returns {Array} lista de participantes
 */
function listarParticipantes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Erro ao ler localStorage:', e);
    return [];
  }
}

/**
 * Salva um participante no localStorage.
 * Impede registro duplicado consecutivo (mesmo nome + turma nos últimos 30s).
 * @param {Object} participante - { nome, turma, pontuacao, nivel }
 * @returns {boolean} true se salvo, false se bloqueado
 */
function salvarParticipante(participante) {
  const lista = listarParticipantes();

  // Verificar duplicata consecutiva (mesmo nome+turma nos últimos 30 segundos)
  const agora = Date.now();
  const duplicata = lista.find(p => {
    const mesmaPessoa = p.nome.toLowerCase() === participante.nome.toLowerCase()
                     && p.turma === participante.turma;
    const recente = (agora - new Date(p.data).getTime()) < 30000;
    return mesmaPessoa && recente;
  });

  if (duplicata) return false;

  // Montar objeto completo
  const novoParticipante = {
    nome:      participante.nome.trim(),
    turma:     participante.turma,
    pontuacao: Number(participante.pontuacao),
    nivel:     participante.nivel,
    data:      new Date().toISOString()
  };

  lista.push(novoParticipante);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    return true;
  } catch (e) {
    console.error('Erro ao salvar no localStorage:', e);
    return false;
  }
}

/**
 * Remove todos os participantes.
 */
function limparParticipantes() {
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * Calcula o ranking das turmas.
 * Soma pontuações de todos os alunos por turma.
 * @returns {Array} [{turma, total, quantidade, media}] ordenado do maior para o menor
 */
function calcularRanking() {
  const lista = listarParticipantes();
  const mapa  = {};

  lista.forEach(p => {
    if (!mapa[p.turma]) {
      mapa[p.turma] = { turma: p.turma, total: 0, quantidade: 0 };
    }
    mapa[p.turma].total     += p.pontuacao;
    mapa[p.turma].quantidade += 1;
  });

  return Object.values(mapa)
    .map(t => ({ ...t, media: Math.round(t.total / t.quantidade) }))
    .sort((a, b) => b.total - a.total);
}

/**
 * Calcula a média geral de pontuação.
 * @returns {number}
 */
function calcularMedia() {
  const lista = listarParticipantes();
  if (lista.length === 0) return 0;
  const soma = lista.reduce((acc, p) => acc + p.pontuacao, 0);
  return Math.round(soma / lista.length);
}

/**
 * Retorna o nome da turma com maior pontuação total.
 * @returns {string}
 */
function melhorTurma() {
  const ranking = calcularRanking();
  return ranking.length > 0 ? ranking[0].turma : '—';
}

/**
 * Retorna o objeto do participante com maior pontuação.
 * @returns {Object|null}
 */
function melhorPontuacao() {
  const lista = listarParticipantes();
  if (lista.length === 0) return null;
  return lista.reduce((melhor, p) => p.pontuacao > melhor.pontuacao ? p : melhor);
}

/**
 * Retorna participantes ordenados por pontuação (maior primeiro).
 * Opcionalmente filtra por turma.
 * @param {string} [turma] - filtro opcional
 * @returns {Array}
 */
function rankingIndividual(turma = '') {
  let lista = listarParticipantes();
  if (turma) lista = lista.filter(p => p.turma === turma);
  return lista.sort((a, b) => b.pontuacao - a.pontuacao);
}

/**
 * Retorna lista de turmas únicas presentes nos dados.
 * @returns {Array<string>}
 */
function turmasUnicas() {
  const lista = listarParticipantes();
  return [...new Set(lista.map(p => p.turma))].sort();
}