import * as Location from 'expo-location';
import { Platform } from 'react-native';

// Pede permissão, verifica se o GPS está ligado e faz a geocodificação reversa
export async function obterLocalizacaoAtual() {
  const permissao = await Location.requestForegroundPermissionsAsync();
  if (permissao.status !== 'granted') {
    return { erro: 'permissao_negada' };
  }

  const gpsLigado = await Location.hasServicesEnabledAsync();
  if (!gpsLigado) {
    return { erro: 'gps_desligado' };
  }

  const posicao = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });

  const { latitude, longitude } = posicao.coords;

  // No celular (Android/iOS), usa a geocodificação nativa do expo-location
  if (Platform.OS !== 'web') {
    const enderecos = await Location.reverseGeocodeAsync({ latitude, longitude });
    const endereco = enderecos[0] || {};

    return {
      erro: null,
      latitude,
      longitude,
      cidade: endereco.city || '',
      subregiao: endereco.subregion || '',
      distrito: endereco.district || '',
      estado: endereco.region || '',
      pais: endereco.country || '',
    };
  }

  // No navegador (web), o expo-location retorna [], então consultamos a cidade pelas coordenadas
  const resp = await fetch(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=pt`
  );
  const geo = await resp.json();
  const listaAdm = geo?.localityInfo?.administrative || [];
  const municipioAdm = listaAdm.find((item) => item.adminLevel === 8)?.name || '';

  return {
    erro: null,
    latitude,
    longitude,
    cidade: municipioAdm || geo.locality || '',
    subregiao: geo.locality || '',
    distrito: geo.city || '',
    estado: geo.principalSubdivision || '',
    pais: geo.countryName || '',
  };
}
