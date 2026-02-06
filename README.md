# Zenith - Life Manager App

Um aplicativo mobile completo para gerenciar todos os aspectos da sua vida: hábitos, tarefas, metas, finanças, diário, notas, técnicas de produtividade e memórias.

## 📱 Funcionalidades

### 🏠 Home
- Dashboard com resumo de hábitos do dia
- Saldo financeiro e gastos
- Gráfico de hábitos da semana
- Distribuição de gastos por categoria

### 🎯 Hábitos
- Criar e gerenciar hábitos diários/semanais/mensais
- Check-in visual para marcar conclusão
- Histórico de completamento
- Rastreamento de progresso

### ✅ Tarefas
- Criar tarefas com prioridade (baixa/média/alta)
- Definir datas de vencimento
- Marcar como completo
- Organizar por categorias

### 🎪 Metas
- Definir metas de longo prazo
- Rastrear progresso (0-100%)
- Categorizar metas
- Acompanhar status (ativa/completa/abandonada)

### 📊 Financeiro
- Registrar receitas e despesas
- Categorizar transações
- Visualizar saldo total
- Gráfico de distribuição de gastos
- Definir orçamentos por categoria

### 📔 Diário
- Escrever entradas diárias
- Selecionar mood (😊😔😤😴😍😐)
- Visualizar histórico
- Rastrear padrões de sentimentos

### 📝 Notas
- Criar e organizar notas
- Adicionar tags
- Fixar notas importantes
- Categorizar por tipo

### ⏱️ Produtividade (Pomodoro)
- Timer de Pomodoro (25 min trabalho + 5 min pausa)
- Histórico de sessões
- Estatísticas diárias
- Alternância automática entre trabalho e pausa

### 💾 Life Tricks (Memórias)
- Guardar filmes, músicas, livros assistidos/ouvidos
- Registrar lugares, pessoas e momentos memoráveis
- Classificar por estrelas (1-5)
- Organizar por tipo e data

### ⚙️ Configurações
- Alternar tema escuro/claro
- Gerenciar notificações
- Lembretes diários
- Limpeza de dados

## 🛠️ Tech Stack

- **Framework**: React Native 0.81 com Expo SDK 54
- **Linguagem**: TypeScript 5.9
- **Styling**: NativeWind (Tailwind CSS)
- **Estado**: React Context + AsyncStorage
- **Gráficos**: React Native SVG
- **Persistência**: AsyncStorage (local)
- **Backend**: tRPC (opcional para sincronização)

## 📋 Requisitos

- Node.js 18+
- npm ou yarn
- Expo CLI
- iOS 13+ ou Android 8+

## 🚀 Instalação

```bash
# Clonar repositório
git clone <repository-url>
cd life-manager-app

# Instalar dependências
pnpm install

# Iniciar desenvolvimento
pnpm dev
```

## 📱 Rodando no Dispositivo

### iOS
```bash
pnpm ios
```

### Android
```bash
pnpm android
```

### Web
```bash
pnpm dev
```

## 🏗️ Estrutura do Projeto

```
life-manager-app/
├── app/                      # Telas e navegação
│   ├── (tabs)/              # Navegação com abas
│   ├── diary.tsx            # Tela de diário
│   ├── notes.tsx            # Tela de notas
│   ├── productivity.tsx      # Tela de Pomodoro
│   ├── lifetricks.tsx       # Tela de memórias
│   └── settings.tsx         # Tela de configurações
├── components/              # Componentes reutilizáveis
│   ├── screen-container.tsx # Container com SafeArea
│   ├── chart-*.tsx          # Componentes de gráficos
│   └── add-*.tsx            # Modais de criação
├── hooks/                   # Hooks customizados
│   ├── use-habits.ts        # Gerenciamento de hábitos
│   ├── use-tasks.ts         # Gerenciamento de tarefas
│   └── use-*.ts             # Outros hooks
├── lib/                     # Utilitários
│   ├── app-context.tsx      # Contexto global
│   ├── utils.ts             # Funções auxiliares
│   └── trpc.ts              # Cliente tRPC
├── server/                  # Backend (opcional)
│   ├── db.ts                # Funções de banco
│   └── routers.ts           # Rotas tRPC
└── drizzle/                 # Schema do banco
    └── schema.ts            # Definição de tabelas
```

## 🎨 Design

- **Paleta de Cores**: Preta e Branca minimalista
- **Tipografia**: Fontes do sistema
- **Ícones**: Material Icons
- **Espaçamento**: Consistente com Tailwind
- **Responsividade**: Otimizado para mobile

## 💾 Persistência de Dados

Atualmente, todos os dados são armazenados localmente em AsyncStorage:

```typescript
// Exemplo: Salvar hábitos
await AsyncStorage.setItem('habits', JSON.stringify(habits));

// Exemplo: Carregar hábitos
const habits = JSON.parse(await AsyncStorage.getItem('habits') || '[]');
```

### Migração para Backend

Para sincronizar dados em múltiplos dispositivos:

1. Implementar autenticação de usuário
2. Criar endpoints tRPC para CRUD
3. Sincronizar dados com servidor
4. Adicionar suporte offline-first

Veja `DATABASE.md` para schema completo.

## 🔐 Segurança

- Senhas nunca são armazenadas localmente
- AsyncStorage usa encriptação nativa do dispositivo
- Dados sensíveis (financeiro) podem ser protegidos com biometria
- Recomenda-se usar HTTPS para sincronização com backend

## 📊 Gráficos

A aplicação inclui três tipos de gráficos:

1. **BarChart**: Hábitos completados por dia da semana
2. **PieChart**: Distribuição de gastos por categoria
3. **LineChart**: Tendências de mood ao longo do tempo

Todos implementados com React Native SVG para máxima compatibilidade.

## 🧪 Testes

```bash
# Executar testes
pnpm test

# Testes com cobertura
pnpm test:coverage
```

## 📦 Build para Produção

### Android

```bash
# Build APK
eas build --platform android

# Build AAB (recomendado para Play Store)
eas build --platform android --app-variant release
```

### iOS

```bash
# Build para TestFlight
eas build --platform ios

# Build para App Store
eas build --platform ios --app-variant release
```

## 📱 Publicação na Play Store

### Preparação

1. Criar conta Google Play Developer ($25 uma vez)
2. Criar aplicação no Google Play Console
3. Gerar chave de assinatura
4. Configurar `app.config.ts` com dados corretos

### Configuração

```typescript
// app.config.ts
const env = {
  appName: "Life Manager",
  appSlug: "life-manager-app",
  iosBundleId: "space.manus.life.manager.app",
  androidPackage: "space.manus.life.manager.app",
};
```

### Submissão

1. Build APK/AAB com EAS
2. Upload no Google Play Console
3. Preencher informações da loja:
   - Descrição
   - Screenshots (mínimo 2)
   - Ícone (512x512)
   - Categoria
   - Classificação etária

4. Revisar e publicar

## 📸 Screenshots para Play Store

Recomendações:
- Resolução: 1080x1920px
- Formato: PNG ou JPEG
- Mínimo 2, máximo 8
- Mostrar principais funcionalidades
- Incluir texto descritivo

## 🐛 Troubleshooting

### Aplicação não inicia
```bash
# Limpar cache
rm -rf node_modules .expo
pnpm install
pnpm dev
```

### Erro de AsyncStorage
```bash
# Reinstalar dependência
pnpm remove @react-native-async-storage/async-storage
pnpm add @react-native-async-storage/async-storage
```

### Gráficos não aparecem
- Verificar se react-native-svg está instalado
- Limpar cache do Metro: `pnpm dev --reset-cache`

## 📄 Licença

MIT License - Veja LICENSE.md para detalhes

## 👨‍💻 Desenvolvedor

**Matheus P. F. Santana**
**Aplicativo**: Zenith

- Email: mathz.devs@gmail.com
- GitHub: [Theussdev-oficial](https://github.com/Theussdev-oficial)
- LinkedIn: [Matheus Paulo F. Santana](https://www.linkedin.com/in/matheus-paulo-f-santana-70429a366?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app)

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Changelog

### v1.0.0 (2026-02-06)
- ✅ Lançamento inicial
- ✅ Todas as funcionalidades principais implementadas
- ✅ Design minimalista preta/branca
- ✅ Gráficos funcionais
- ✅ Persistência local com AsyncStorage

## 🙏 Agradecimentos

- Expo team por framework incrível
- React Native community
- Tailwind CSS por styling utilities

---

**Status**: ✅ Pronto para produção

Para suporte, abra uma issue no repositório ou entre em contato com o desenvolvedor.
