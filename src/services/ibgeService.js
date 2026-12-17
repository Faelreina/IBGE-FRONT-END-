// Chamadas para a API pública do IBGE
const URL_LOCALIDADES = 'https://servicodados.ibge.gov.br/api/v1/localidades';
const URL_AGREGADOS = 'https://servicodados.ibge.gov.br/api/v3/agregados';

// Deixa tudo minúsculo e sem acentos para não dar erro na busca (ex: "São Paulo" -> "sao paulo")
export function limparTexto(texto = '') {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[-']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// 1. Busca todos os estados do Brasil
export async function buscarEstados() {
  const resposta = await fetch(`${URL_LOCALIDADES}/estados?orderBy=nome`);
  if (!resposta.ok) {
    throw new Error('Erro ao buscar estados no IBGE.');
  }
  return resposta.json();
}

// 2. Busca todos os municípios de um estado (ex: "SP")
export async function buscarMunicipios(uf) {
  const resposta = await fetch(`${URL_LOCALIDADES}/estados/${uf}/municipios?orderBy=nome`);
  if (!resposta.ok) {
    throw new Error('Erro ao buscar municípios no IBGE.');
  }

  const lista = await resposta.json();

  // Separa só os campos que vamos mostrar na tela
  return lista.map((item) => {
    const ufDados =
      item.microrregiao?.mesorregiao?.UF ||
      item['regiao-imediata']?.['regiao-intermediaria']?.UF;

    return {
      id: String(item.id),
      nome: item.nome,
      uf: ufDados?.sigla || uf,
      regiao: ufDados?.regiao?.nome || '',
      microrregiao: item.microrregiao?.nome || item['regiao-imediata']?.nome || '',
    };
  });
}

// 3. Busca a população estimada mais recente (tabela 6579, variável 9324)
export async function buscarPopulacao(codigoMunicipio) {
  const url = `${URL_AGREGADOS}/6579/periodos/-1/variaveis/9324?localidades=N6[${codigoMunicipio}]`;
  const resposta = await fetch(url);
  if (!resposta.ok) {
    throw new Error('Erro ao buscar população no IBGE.');
  }

  const dados = await resposta.json();
  const serie = dados?.[0]?.resultados?.[0]?.series?.[0]?.serie;

  if (!serie) {
    throw new Error('População não encontrada.');
  }

  // Pega o último ano disponível (ex: "2026") e o número da população
  const ano = Object.keys(serie)[0];
  const populacao = Number(serie[ano]);

  return { ano, populacao };
}

// 4. Recebe os dados de endereço do GPS e procura o município correspondente no IBGE
export async function buscarMunicipioPorCidadeEstado(cidade, estado, subregiao = '', distrito = '') {
  const candidatosCidade = [cidade, subregiao, distrito]
    .map((nome) => limparTexto(nome))
    .filter((nome) => nome.length > 0);

  const estadoLimpo = limparTexto(estado)
    .replace(/^estado d[eoa]\s+/, '')
    .replace(/^state of\s+/, '');

  if (candidatosCidade.length === 0 || !estadoLimpo) {
    return null;
  }

  const estados = await buscarEstados();
  const ufEncontrada = estados.find(
    (item) => limparTexto(item.sigla) === estadoLimpo || limparTexto(item.nome) === estadoLimpo
  );

  if (!ufEncontrada) {
    return null;
  }

  const municipios = await buscarMunicipios(ufEncontrada.sigla);

  // Testa em ordem: city -> subregion -> district (no Android, às vezes o município vem em subregion)
  let municipio = null;
  for (const nomeCandidato of candidatosCidade) {
    municipio = municipios.find((item) => limparTexto(item.nome) === nomeCandidato);
    if (municipio) break;
  }

  if (!municipio) {
    return null;
  }

  const dadosPop = await buscarPopulacao(municipio.id);

  return {
    id: municipio.id,
    nome: municipio.nome,
    uf: municipio.uf,
    regiao: municipio.regiao,
    microrregiao: municipio.microrregiao,
    populacao: dadosPop.populacao,
    ano: dadosPop.ano,
  };
}
