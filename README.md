# IBGE Geo — App (`IBGE-FRONT-END-`)

App em React Native (Expo SDK 58) que pega a localização do usuário pelo GPS, identifica o município na API pública do IBGE e salva os registros no backend.

## Por que escolhi a API do IBGE

Escolhi as APIs de **Localidades (v1)** e **Agregados (v3 — tabela 6579, variável 9324)** porque são gratuitas, oficiais e não precisam de API Key. Com elas consigo listar estados e municípios, cruzar cidade/UF com o código oficial de 7 dígitos e mostrar a população estimada atualizada.

## Estrutura

```text
IBGE-FRONT-END-/
├── src/
│   ├── components/
│   │   ├── MensagemStatus.js          # Avisos de erro, permissão e GPS
│   │   └── MunicipioCard.js           # Cartão com os dados do município
│   ├── navigation/
│   │   └── AppNavigator.js            # Abas (Início, Explorar, Histórico) + Detalhes
│   ├── screens/
│   │   ├── InicioScreen.js            # GPS + IBGE + botão Salvar
│   │   ├── ExplorarScreen.js          # Lista de estados e busca de municípios
│   │   ├── DetalhesMunicipioScreen.js # Detalhes e população do município
│   │   └── HistoricoScreen.js         # Registros salvos no backend
│   └── services/
│       ├── apiService.js              # GET, POST e DELETE no backend
│       ├── ibgeService.js             # Chamadas para a API do IBGE
│       └── locationService.js         # Permissão, GPS e geocodificação reversa
├── App.js
├── app.json
└── package.json
```

## Como rodar

1. Instale os pacotes:
   ```bash
   npm install
   ```
2. *(Opcional)* Crie o `.env` caso queira fixar a URL do backend (se PC e celular estiverem no mesmo Wi-Fi, o `apiService.js` já tenta descobrir o IP automaticamente):
   ```env
   EXPO_PUBLIC_API_URL=http://SEU_IPV4:3000
   ```
3. Inicie o Expo:
   ```bash
   npx expo start
   ```

## Testando no celular (Expo Go)

No celular **não dá para usar `localhost`**, porque `localhost` aponta para o próprio celular e não para o computador.

1. Deixe o **PC e o celular no mesmo Wi-Fi** (usando Expo Go compatível com o **SDK 58**).
2. Deixe o backend rodando (`npm run dev`) e a porta `3000` liberada no Firewall do Windows.
3. Se tiver VPN ativa no Windows (tipo Radmin VPN), force o IP da sua rede local antes de rodar o Expo:
   ```powershell
   $env:REACT_NATIVE_PACKAGER_HOSTNAME="SEU_IPV4_LOCAL"
   npx expo start --clear
   ```
   Ou use `npm run start:tunnel`.

   Tecnologias utilizadas
React Native + Expo (~58.1.4)
React Navigation (@react-navigation/bottom-tabs e @react-navigation/native-stack)
expo-location (permissão, verificação de GPS ligado, latitude/longitude e geocodificação reversa)
expo-constants (detecção automática do IP local do servidor no Expo Go)
