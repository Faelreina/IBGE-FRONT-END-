# IBGE Geo — App Mobile (React Native + Expo)

Aplicativo mobile em **React Native (Expo)** que identifica a localização do usuário via GPS, cruza com a API pública do IBGE e salva os registros em um backend próprio.

## Justificativa da API do IBGE

As APIs de **Localidades (v1)** e **Agregados (v3 — tabela 6579, variável 9324)** do IBGE foram escolhidas por serem públicas, gratuitas e oficiais. Com elas, o app lista os 27 estados e todos os municípios brasileiros pelo código IBGE de 7 dígitos, além de consultar a população estimada mais recente de cada cidade.

## Tecnologias utilizadas

- React Native + Expo
- React Navigation (Bottom Tabs + Native Stack)
- `expo-location` (permissão, GPS e geocodificação reversa)

## Estrutura do projeto

```text
ibge-geo-app/
├── src/
│   ├── components/
│   │   ├── MensagemStatus.js       # Avisos de erro, permissão negada e lista vazia
│   │   └── MunicipioCard.js        # Cartão com dados do município
│   ├── navigation/
│   │   └── AppNavigator.js         # Abas (Início, Explorar, Histórico) + Detalhes
│   ├── screens/
│   │   ├── InicioScreen.js         # GPS + IBGE + botão Salvar
│   │   ├── ExplorarScreen.js       # Lista de estados e municípios com busca
│   │   ├── DetalhesMunicipioScreen.js # Detalhes e população do município
│   │   └── HistoricoScreen.js      # Registros salvos no backend
│   └── services/
│       ├── apiService.js           # Comunicação GET/POST com o backend
│       ├── ibgeService.js          # Chamadas para a API do IBGE
│       └── locationService.js      # Permissão, GPS e geocodificação reversa
├── .env.example
├── .gitignore
├── App.js
├── app.json
├── package.json
└── README.md
```

## Funcionalidades e tratamentos

- **Início:** pede permissão de localização, verifica se o GPS está ligado, pega latitude/longitude, faz geocodificação reversa, identifica o município no IBGE e permite salvar no backend. Trata carregamento, erro de rede, permissão negada, GPS desligado e município não encontrado.
- **Explorar:** lista os estados e municípios com busca sem distinção de acentos e abre a tela de detalhes com a população estimada.
- **Histórico:** exibe os registros salvos no backend ordenados do mais recente ao mais antigo.
