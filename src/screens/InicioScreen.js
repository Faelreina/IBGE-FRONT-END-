import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';

import MunicipioCard from '../components/MunicipioCard';
import MensagemStatus from '../components/MensagemStatus';
import { obterLocalizacaoAtual } from '../services/locationService';
import { buscarMunicipioPorCidadeEstado } from '../services/ibgeService';
import { salvarRegistro } from '../services/apiService';

// Tela 1: Início - pega GPS, cruza com o IBGE e salva no backend
export default function InicioScreen() {
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [aviso, setAviso] = useState(null);
  const [coordenadas, setCoordenadas] = useState(null);
  const [municipio, setMunicipio] = useState(null);

  async function carregarLocalizacao() {
    setCarregando(true);
    setAviso(null);
    setMunicipio(null);

    try {
      const local = await obterLocalizacaoAtual();

      if (local.erro === 'permissao_negada') {
        setAviso({
          icone: 'lock-closed-outline',
          titulo: 'Permissão negada',
          texto: 'Autorize o acesso à localização nas configurações do celular ou navegador.',
        });
        return;
      }

      if (local.erro === 'gps_desligado') {
        setAviso({
          icone: 'navigate-outline',
          titulo: 'GPS desligado',
          texto: 'Ligue a localização do aparelho e tente novamente.',
        });
        return;
      }

      setCoordenadas({ latitude: local.latitude, longitude: local.longitude });

      const dadosIbge = await buscarMunicipioPorCidadeEstado(
        local.cidade,
        local.estado,
        local.subregiao,
        local.distrito
      );

      if (!dadosIbge) {
        const cidadeTexto = local.cidade || local.subregiao || 'cidade desconhecida';
        const estadoTexto = local.estado || 'UF desconhecida';
        const paisTexto = local.pais ? ` (${local.pais})` : '';

        setAviso({
          icone: 'help-circle-outline',
          titulo: 'Município não encontrado',
          texto: `Local detectado: ${cidadeTexto} - ${estadoTexto}${paisTexto}. Se estiver usando emulador, configure o GPS para uma cidade do Brasil.`,
        });
        return;
      }

      setMunicipio(dadosIbge);
    } catch (erro) {
      setAviso({
        icone: 'alert-circle-outline',
        titulo: 'Erro ao obter localização',
        texto: erro.message || 'Verifique sua internet e tente novamente.',
      });
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarLocalizacao();
  }, []);

  async function aoSalvar() {
    if (!municipio || !coordenadas) return;

    setSalvando(true);
    try {
      await salvarRegistro({
        latitude: coordenadas.latitude,
        longitude: coordenadas.longitude,
        codigoMunicipio: municipio.id,
        nomeMunicipio: municipio.nome,
        uf: municipio.uf,
        populacao: municipio.populacao,
      });

      Alert.alert('Sucesso', 'Registro salvo no histórico!');
    } catch (erro) {
      Alert.alert('Erro ao salvar', erro.message || 'Verifique se o backend está ligado.');
    } finally {
      setSalvando(false);
    }
  }

  if (carregando) {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titulo}>Minha Localização</Text>
        <ActivityIndicator size="large" color="#0F766E" style={{ marginTop: 40 }} />
      </ScrollView>
    );
  }

  if (aviso) {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titulo}>Minha Localização</Text>
        <MensagemStatus
          icone={aviso.icone}
          titulo={aviso.titulo}
          texto={aviso.texto}
          onTentarNovamente={carregarLocalizacao}
        />
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Minha Localização</Text>

      {municipio && coordenadas && (
        <>
          <MunicipioCard
            nomeMunicipio={municipio.nome}
            uf={municipio.uf}
            codigoMunicipio={municipio.id}
            regiao={municipio.regiao}
            microrregiao={municipio.microrregiao}
            populacao={municipio.populacao}
            ano={municipio.ano}
            latitude={coordenadas.latitude}
            longitude={coordenadas.longitude}
          />

          <TouchableOpacity
            style={styles.botaoSalvar}
            onPress={aoSalvar}
            disabled={salvando}
          >
            <Text style={styles.textoBotao}>
              {salvando ? 'Salvando...' : 'Salvar no Histórico'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.botaoAtualizar} onPress={carregarLocalizacao}>
            <Text style={styles.textoAtualizar}>Atualizar localização</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 16, backgroundColor: '#F1F5F9' },
  titulo: { fontSize: 20, fontWeight: 'bold', color: '#0F172A', marginBottom: 8 },
  botaoSalvar: {
    backgroundColor: '#0F766E',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  textoBotao: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
  botaoAtualizar: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  textoAtualizar: { color: '#0F766E', fontWeight: '600' },
});
