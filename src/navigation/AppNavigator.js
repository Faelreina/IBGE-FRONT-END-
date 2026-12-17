import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import InicioScreen from '../screens/InicioScreen';
import ExplorarScreen from '../screens/ExplorarScreen';
import DetalhesMunicipioScreen from '../screens/DetalhesMunicipioScreen';
import HistoricoScreen from '../screens/HistoricoScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Pilha da aba Explorar: lista de municípios -> tela de detalhes
function ExplorarStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ExplorarLista"
        component={ExplorarScreen}
        options={{ title: 'Explorar IBGE' }}
      />
      <Stack.Screen
        name="DetalhesMunicipio"
        component={DetalhesMunicipioScreen}
        options={{ title: 'Detalhes do Município' }}
      />
    </Stack.Navigator>
  );
}

// Navegação principal por abas (Início, Explorar e Histórico)
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarActiveTintColor: '#0F766E',
          tabBarInactiveTintColor: '#64748B',
          tabBarIcon: ({ color, size }) => {
            if (route.name === 'Inicio') return <Ionicons name="location-outline" size={size} color={color} />;
            if (route.name === 'Explorar') return <Ionicons name="search-outline" size={size} color={color} />;
            return <Ionicons name="time-outline" size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Inicio" component={InicioScreen} options={{ title: 'Início' }} />
        <Tab.Screen
          name="Explorar"
          component={ExplorarStack}
          options={{ title: 'Explorar', headerShown: false }}
        />
        <Tab.Screen name="Historico" component={HistoricoScreen} options={{ title: 'Histórico' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
