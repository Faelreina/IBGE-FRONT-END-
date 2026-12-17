import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Componente simples para mostrar avisos, erros ou lista vazia
export default function MensagemStatus({ icone = 'alert-circle-outline', titulo, texto, onTentarNovamente }) {
  return (
    <View style={styles.caixa}>
      <Ionicons name={icone} size={42} color="#0F766E" />
      <Text style={styles.titulo}>{titulo}</Text>
      {texto ? <Text style={styles.texto}>{texto}</Text> : null}

      {onTentarNovamente ? (
        <TouchableOpacity style={styles.botao} onPress={onTentarNovamente}>
          <Text style={styles.textoBotao}>Tentar novamente</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  caixa: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginTop: 12,
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 10,
    textAlign: 'center',
  },
  texto: {
    fontSize: 14,
    color: '#475569',
    marginTop: 6,
    textAlign: 'center',
  },
  botao: {
    marginTop: 14,
    backgroundColor: '#0F766E',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
