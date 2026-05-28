# Dashboard ControlTub - Ferramenta de Qualidade EPC12

## 📋 Descrição

Dashboard interativo para análise de qualidade de sistemas ControlTub com foco em monitoramento de parâmetros técnicos EPC12. A ferramenta processa dados de entrada e fornece análises de conformidade em tempo real.

## 🎯 Funcionalidades

- **Formulário de Entrada Intuitivo**: Coleta de dados de equipamentos
- **Processamento de Dados**: Análise automática de parâmetros técnicos
- **Índice de Conformidade**: Cálculo ponderado de qualidade
- **Sistema de Status**: Classificação de desempenho (Excelente, Bom, Aceitável, Crítico)
- **Recomendações Automáticas**: Sugestões baseadas nos parâmetros coletados
- **Interface Responsiva**: Compatível com dispositivos móveis e desktop

## 📊 Parâmetros Monitorados

- **Temperatura**: -50°C a 150°C
- **Pressão**: 0 a 100 Bar
- **Vazão**: 0 a 1000 L/min
- **Eficiência**: 0 a 100%

## 🚀 Como Usar

1. Abra o arquivo `index.html` em seu navegador web
2. Preencha os campos do formulário com os dados do equipamento:
   - ID do Equipamento
   - Temperatura
   - Pressão
   - Vazão
   - Eficiência
   - Observações (opcional)
3. Clique em "Processar Dados"
4. Visualize os resultados da análise
5. Clique em "Nova Análise" para realizar outra avaliação

## 📁 Estrutura de Arquivos

```
QUALIDADE_EPC12/
├── index.html      # Página principal HTML
├── styles.css      # Folha de estilos
├── script.js       # Lógica JavaScript
└── README.md       # Este arquivo
```

## 🎨 Design

- **Paleta de Cores**: Gradiente púrpura/azul moderno
- **Tipografia**: Segoe UI com fallbacks
- **Layout**: Grid responsivo
- **Animações**: Transições suaves
- **Acessibilidade**: Labels descritivos e navegação por teclado

## 🔧 Tecnologias

- HTML5
- CSS3 (Grid, Flexbox, Gradientes)
- JavaScript Vanilla (ES6+)

## 📈 Algoritmo de Conformidade

A conformidade é calculada como uma média ponderada de:

- Temperatura (25% do peso): Ideal em 25°C
- Pressão (25% do peso): Ideal em 6 Bar
- Vazão (25% do peso): Aumenta com o fluxo
- Eficiência (25% do peso): Diretamente proporcional

### Classificação de Status

| Score | Status | Ação |
|-------|--------|------|
| ≥ 85% | ✓ Excelente | Continuar operação normal |
| 70-84% | ◐ Bom | Monitorar |
| 50-69% | ⚠ Aceitável | Revisar em breve |
| < 50% | ✗ Crítico | Manutenção imediata |

## 🎯 Próximas Melhorias

- [ ] Exportação de relatórios em PDF
- [ ] Histórico de análises (localStorage)
- [ ] Gráficos de tendências
- [ ] Integração com banco de dados
- [ ] API REST para integração
- [ ] Dashboard com múltiplos equipamentos

## 🤝 Contribuindo

Para contribuir com melhorias:

1. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
2. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
3. Push para a branch (`git push origin feature/AmazingFeature`)
4. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT - veja o arquivo LICENSE para detalhes.

## 📧 Suporte

Para dúvidas ou sugestões, abra uma issue no repositório.

---

**Desenvolvido com ❤️ para análise de qualidade** | 2026