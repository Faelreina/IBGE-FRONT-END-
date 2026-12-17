import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text } from 'react-native';

import MunicipioCard from '../components/MunicipioCard';
import MensagemStatus from '../components/MensagemStatus';
import { buscarPopulacao } from '../services/ibgeService';

// Tela de detalhes do município escolhido na aba Explorar
export default function DetalhesMunicipioScreen({ route }) {
  const { municipio } = route.params;

  const [populacao, setPopulacao] = useState(null);
  const [ano, setAno] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  async function carregarPopulacao() {
    setCarregando(true);
    setErro(null);
    try {
      const dados = await buscarPopulacao(municipio.id);
      setPopulacao(dados.populacao);
      setAno(dados.ano);
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarPopulacao();
  }, [municipio.id]);

  if (carregando) {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <ActivityIndicator size="large" color="#0F766E" style={{ marginTop: 30 }} />
      </ScrollView>
    );
  }

  if (erro) {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <MensagemStatus
          titulo="Erro ao buscar população"
          texto={erro}
          onTentarNovamente={carregarPopulacao}
        />
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <MunicipioCard
        nomeMunicipio={municipio.nome}
        uf={municipio.uf}
        codigoMunicipio={municipio.id}
        regiao={municipio.regiao}
        microrregiao={municipio.microrregiao}
        populacao={populacao}
        ano={ano}
      />
      <Text style={styles.fonte}>Fonte: IBGE (Localidades e Agregados 6579)</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 16, backgroundColor: '#F1F5F9' },
  fonte: { textAlign: 'center', fontSize: 12, color: '#64748B', marginTop: 8 },
});
