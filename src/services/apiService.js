// URL do backend vinda do arquivo .env (use o IPv4 do PC, nunca localhost no celular)
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://192.168.0.10:3000';

// POST /registros - salva localização e dados do município no MongoDB Atlas
export async function salvarRegistro(dados) {
  const resposta = await fetch(`${API_URL}/registros`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });

  if (!resposta.ok) {
    const erro = await resposta.json().catch(() => ({}));
    throw new Error(erro.erro || 'Não foi possível salvar no servidor.');
  }

  return resposta.json();
}

// GET /registros - busca os registros salvos do mais recente ao mais antigo
export async function buscarRegistros() {
  const resposta = await fetch(`${API_URL}/registros`);

  if (!resposta.ok) {
    throw new Error('Não foi possível buscar o histórico no servidor.');
  }

  return resposta.json();
}
