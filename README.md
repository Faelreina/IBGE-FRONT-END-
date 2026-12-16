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

## Configuração e execução local

1. Instale as dependências:
```bash
npm install
```

2. Crie o arquivo `.env` a partir do `.env.example` e informe o IP do computador onde o backend está rodando:
```env
EXPO_PUBLIC_API_URL=http://SEU_IPV4:3000
```

3. Inicie o Expo:
```bash
npx expo start
```

## Como testar no celular físico (Importante!)

No celular físico, **não funciona usar `localhost` ou `127.0.0.1`**, pois dentro do aparelho `localhost` aponta para o próprio celular, e não para o computador onde está o backend.

1. Conecte o **celular e o computador na mesma rede Wi-Fi**.
2. No Windows, rode `ipconfig` no terminal e copie o seu **Endereço IPv4** (ex.: `192.168.0.15`).
3. Coloque `EXPO_PUBLIC_API_URL=http://192.168.0.15:3000` no arquivo `.env` do app.
4. Deixe o backend rodando (`npm run dev` na pasta `ibge-geo-backend`).
5. Abra o **Expo Go** no celular e leia o QR Code exibido pelo `npx expo start`.
