import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

// Cartão reutilizável para exibir os dados do município
export default function MunicipioCard({
  nomeMunicipio,
  uf,
  codigoMunicipio,
  regiao,
  microrregiao,
  populacao,
  ano,
  latitude,
  longitude,
}) {
  const populacaoFormatada =
    populacao !== null && populacao !== undefined
      ? Number(populacao).toLocaleString('pt-BR')
      : 'Não informada';

  return (
    <View style={styles.card}>
      <View style={styles.topo}>
        <View style={{ flex: 1 }}>
          <Text style={styles.nome}>{nomeMunicipio}</Text>
          <Text style={styles.codigo}>Código IBGE: {codigoMunicipio}</Text>
        </View>
        <View style={styles.ufBox}>
          <Text style={styles.ufTexto}>{uf}</Text>
        </View>
      </View>

      <View style={styles.linha}>
        <Text style={styles.label}>População estimada{ano ? ` (${ano})` : ''}:</Text>
        <Text style={styles.valorDestaque}>{populacaoFormatada} hab.</Text>
      </View>

      {regiao ? (
        <View style={styles.linha}>
          <Text style={styles.label}>Região:</Text>
          <Text style={styles.valor}>{regiao}</Text>
        </View>
      ) : null}

      {microrregiao ? (
        <View style={styles.linha}>
          <Text style={styles.label}>Microrregião:</Text>
          <Text style={styles.valor}>{microrregiao}</Text>
        </View>
      ) : null}

      {latitude !== undefined && longitude !== undefined ? (
        <View style={styles.linha}>
          <Text style={styles.label}>Coordenadas:</Text>
          <Text style={styles.valor}>
            {Number(latitude).toFixed(4)}, {Number(longitude).toFixed(4)}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginVertical: 8,
  },
  topo: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    paddingBottom: 12,
    marginBottom: 12,
  },
  nome: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  codigo: {
    fontSize: 13,
    color: '#475569',
    marginTop: 2,
  },
  ufBox: {
    backgroundColor: '#CCFBF1',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  ufTexto: {
    color: '#0F766E',
    fontWeight: 'bold',
    fontSize: 15,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: '#475569',
  },
  valor: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  valorDestaque: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F766E',
  },
});
