import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import MensagemStatus from '../components/MensagemStatus';
import { buscarEstados, buscarMunicipios, limparTexto } from '../services/ibgeService';

// Tela 2: Explorar estados e municípios usando a API do IBGE
export default function ExplorarScreen({ navigation }) {
  const [estados, setEstados] = useState([]);
  const [ufAtual, setUfAtual] = useState('SP');
  const [municipios, setMunicipios] = useState([]);
  const [busca, setBusca] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  async function carregarEstados() {
    try {
      const lista = await buscarEstados();
      setEstados(lista);
    } catch (e) {
      setErro(e.message);
    }
  }

  async function carregarMunicipios(uf) {
    setCarregando(true);
    setErro(null);
    try {
      const lista = await buscarMunicipios(uf);
      setMunicipios(lista);
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarEstados();
  }, []);

  useEffect(() => {
    setBusca('');
    carregarMunicipios(ufAtual);
  }, [ufAtual]);

  const municipiosFiltrados = municipios.filter((item) =>
    limparTexto(item.nome).includes(limparTexto(busca))
  );

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Escolha um estado:</Text>

      <View style={{ marginBottom: 10 }}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={estados}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.chip, ufAtual === item.sigla && styles.chipAtivo]}
              onPress={() => setUfAtual(item.sigla)}
            >
              <Text style={[styles.chipTexto, ufAtual === item.sigla && styles.chipTextoAtivo]}>
                {item.sigla}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome do município..."
        value={busca}
        onChangeText={setBusca}
      />

      {carregando && (
        <ActivityIndicator size="large" color="#0F766E" style={{ marginTop: 30 }} />
      )}

      {!carregando && erro && (
        <MensagemStatus
          titulo="Erro ao carregar dados"
          texto={erro}
          onTentarNovamente={() => carregarMunicipios(ufAtual)}
        />
      )}

      {!carregando && !erro && (
        <FlatList
          data={municipiosFiltrados}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <MensagemStatus
              icone="search-outline"
              titulo="Nenhum município encontrado"
              texto="Tente digitar outro nome."
            />
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.item}
              onPress={() => navigation.navigate('DetalhesMunicipio', { municipio: item })}
            >
              <Text style={styles.itemNome}>{item.nome}</Text>
              <Text style={styles.itemCodigo}>Código IBGE: {item.id}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F1F5F9' },
  label: { fontSize: 14, fontWeight: 'bold', color: '#0F172A', marginBottom: 8 },
  chip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    marginRight: 8,
  },
  chipAtivo: { backgroundColor: '#0F766E', borderColor: '#0F766E' },
  chipTexto: { fontWeight: 'bold', color: '#0F172A' },
  chipTextoAtivo: { color: '#FFFFFF' },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 12,
  },
  item: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 8,
  },
  itemNome: { fontSize: 16, fontWeight: '600', color: '#0F172A' },
  itemCodigo: { fontSize: 12, color: '#475569', marginTop: 2 },
});
