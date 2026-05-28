````markdown
# Weather Dashboard - Ferramenta de Previsão do Tempo

## 📋 Descrição

Um dashboard interativo de previsão do tempo que fornece dados meteorológicos em tempo real usando a API pública **Open-Meteo** (gratuita, sem necessidade de autenticação).

## 🌤️ Funcionalidades Principais

### 1. **Busca de Cidades**
- 🔍 Busca interativa com autocomplete
- Sugestões em tempo real enquanto digita
- Suporte a cidades em todo o mundo
- Reconhecimento automático de país/região

### 2. **Dados Meteorológicos Atuais**
- 🌡️ Temperatura em tempo real
- 💨 Velocidade do vento
- 💧 Umidade relativa do ar
- 🔹 Pressão atmosférica
- 👁️ Visibilidade
- 🌡️ Sensação térmica
- 🌧️ Chance de chuva

### 3. **Previsão de 5 Dias**
- 📅 Previsão para próximos 5 dias
- 🌡️ Temperaturas máximas e mínimas
- 🎨 Ícones climáticos dinâmicos
- 🌧️ Previsão de precipitação
- 📊 Descrição do tempo

### 4. **Previsão Horária**
- ⏰ Próximas 24 horas
- 🕐 Dados horários completos
- 💧 Probabilidade de chuva por hora
- 🎨 Ícones atualizados por hora

### 5. **Geolocalização**
- 📍 Botão para usar localização atual
- Automático com permissão do navegador
- Carregamento de clima local instantâneo

### 6. **Interface Responsiva**
- 📱 Totalmente responsivo
- Desktop, Tablet, Smartphone
- Design moderno e intuitivo
- Acessível em qualquer dispositivo

## 📁 Estrutura de Arquivos

```
Weather Dashboard/
├── weather-dashboard.html     # Página principal
├── weather-styles.css         # Estilos e layout
├── weather-api.js            # Serviço de API
├── weather-dashboard.js      # Lógica da aplicação
└── WEATHER_README.md         # Esta documentação
```

## 🚀 Como Usar

### Localmente
1. Baixe os arquivos do repositório
2. Abra `weather-dashboard.html` em seu navegador
3. Digite o nome de uma cidade
4. Visualize os dados meteorológicos

### No GitHub
1. Acesse: `https://github.com/amandaabraaopaixao-code/QUALIDADE_EPC12`
2. Clique em `weather-dashboard.html`
3. Clique no botão "Raw"
4. Abra em seu navegador

## 🔌 API Utilizada

### Open-Meteo API
- **URL Base**: `https://api.open-meteo.com/v1`
- **Vantagens**:
  - ✅ Gratuita - sem custos
  - ✅ Sem autenticação - sem API key necessária
  - ✅ Sem rate limiting agressivo
  - ✅ Acurada e confiável
  - ✅ Cobertura global

### Endpoints Utilizados

#### Busca de Cidades (Geocoding)
```
GET https://geocoding-api.open-meteo.com/v1/search
Parâmetros:
- name: Nome da cidade
- count: Número de resultados
- language: Idioma (pt para português)
```

#### Dados Meteorológicos
```
GET https://api.open-meteo.com/v1/forecast
Parâmetros:
- latitude: Latitude
- longitude: Longitude
- current: Dados atuais
- hourly: Dados horários
- daily: Dados diários
- timezone: Fuso horário automático
- forecast_days: Dias de previsão
```

## 🎨 Cores e Design

### Paleta de Cores
```
Primária:      #667eea (Azul Púrpura)
Secundária:    #764ba2 (Roxo)
Acento:        #f39c12 (Laranja)
Sucesso:       #27ae60 (Verde)
Perigo:        #e74c3c (Vermelho)
Info:          #3498db (Azul)
```

### Características de Design
- 📐 Grid layout responsivo
- 🔄 Transições suaves
- 🎯 Ícones informativos
- 📊 Visualização clara de dados
- ⚡ Carregamento rápido

## 🔧 Funcionalidades Técnicas

### Busca Avançada
- Autocomplete em tempo real
- Validação de entrada
- Tratamento de erros
- Sugestões contextuais

### Manipulação de Dados
- Conversão de unidades
- Formatação de datas
- Cálculos meteorológicos
- Classificações (UV Index, etc)

### Geolocalização
- Suporte a localização do navegador
- Reverse geocoding
- Permissões do browser
- Tratamento de erros

### Cache e Performance
- Timeout configurável
- Requisições otimizadas
- Renderização eficiente
- Carregamento assíncrono

## 📊 Códigos Meteorológicos (WMO)

A API utiliza códigos WMO para diferentes condições climáticas:

| Código | Descrição |
|--------|-----------|
| 0 | Céu limpo |
| 1-2 | Principalmente/Parcialmente nublado |
| 3 | Nublado |
| 45-48 | Névoa |
| 51-55 | Chuva leve/moderada |
| 61-65 | Chuva fraca/moderada/forte |
| 71-75 | Neve |
| 80-82 | Chuvas ocasionais |
| 95-99 | Trovoada |

## 🛠️ Desenvolvimento

### Requisitos
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Conexão com internet
- JavaScript habilitado

### Estrutura do Código

#### `weather-api.js`
- Classe `WeatherAPI`
- Métodos de requisição
- Conversão de dados
- Cálculos meteorológicos

#### `weather-dashboard.js`
- Classe `WeatherDashboard`
- Gerenciamento de UI
- Eventos e interações
- Renderização de dados

## 📈 Próximas Melhorias

- [ ] Previsão estendida (14 dias)
- [ ] Histórico de buscas (localStorage)
- [ ] Comparação entre cidades
- [ ] Gráficos de tendências
- [ ] Exportação de relatórios
- [ ] Modo escuro
- [ ] Notificações de alertas
- [ ] Integração com mapas
- [ ] PWA (Progressive Web App)
- [ ] Suporte offline

## 🔒 Privacidade e Segurança

- ✅ Sem armazenamento de dados pessoais
- ✅ Requisições HTTPS
- ✅ Sem cookies desnecessários
- ✅ Código aberto e auditável
- ✅ API pública e verificada

## 📞 Suporte

Para dúvidas, sugestões ou relatórios de bugs:
1. Abra uma issue no repositório
2. Descreva o problema detalhadamente
3. Inclua prints/vídeos se aplicável

## 📄 Licença

Este projeto está sob a licença MIT - veja o arquivo LICENSE para detalhes.

## 🙏 Créditos

- **Open-Meteo API** - Dados meteorológicos
- **Font Awesome** - Ícones
- **GitHub Pages** - Hospedagem
- **Weather Icons** - Ícones climáticos

---

**Desenvolvido com ❤️ para análise meteorológica em tempo real** | 2026

Última atualização: 28/05/2026
````
