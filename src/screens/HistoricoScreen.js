import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';

import MunicipioCard from '../components/MunicipioCard';
import MensagemStatus from '../components/MensagemStatus';
import { buscarRegistros } from '../services/apiService';

// Tela 3: Histórico - lista os registros salvos no backend (mais recente primeiro)
export default function HistoricoScreen({ navigation }) {
  const [registros, setRegistros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  async function carregarHistorico() {
    setCarregando(true);
    setErro(null);
    try {
      const lista = await buscarRegistros();
      setRegistros(lista);
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarHistorico();

    // Recarrega automaticamente toda vez que o usuário abrir esta aba
    const sair = navigation.addListener('focus', carregarHistorico);
    return sair;
  }, [navigation]);

  if (carregando) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0F766E" style={{ marginTop: 40 }} />
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.container}>
        <MensagemStatus
          titulo="Erro ao carregar histórico"
          texto={erro}
          onTentarNovamente={carregarHistorico}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={registros}
        keyExtractor={(item) => item._id}
        refreshing={carregando}
        onRefresh={carregarHistorico}
        ListEmptyComponent={
          <MensagemStatus
            icone="time-outline"
            titulo="Nenhum registro salvo"
            texto="Vá na aba Início e toque em Salvar no Histórico."
          />
        }
        renderItem={({ item }) => (
          <View style={styles.blocoItem}>
            <Text style={styles.data}>
              Salvo em: {new Date(item.data).toLocaleString('pt-BR')}
            </Text>
            <MunicipioCard
              nomeMunicipio={item.nomeMunicipio}
              uf={item.uf}
              codigoMunicipio={item.codigoMunicipio}
              populacao={item.populacao}
              latitude={item.latitude}
              longitude={item.longitude}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F1F5F9' },
  blocoItem: { marginBottom: 8 },
  data: { fontSize: 12, color: '#475569', fontWeight: '600', marginLeft: 4 },
});
