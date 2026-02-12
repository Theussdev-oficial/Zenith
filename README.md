# Life Manager App (Zenith)

Uma aplicação mobile completa para gerenciamento de vida pessoal, construída com React Native, Expo, TypeScript e tRPC.

## Funcionalidades

- **Hábitos** - Rastreie hábitos diários, semanais e mensais com estatísticas
- **Tarefas** - Gerencie tarefas com prioridades e status
- **Metas** - Defina e acompanhe metas com progresso
- **Transações** - Registre receitas e despesas
- **Diário** - Escreva entradas de diário com mood tracking
- **Notas** - Crie notas coloridas e organizadas
- **Memórias** - Guarde memórias, conquistas e lições aprendidas
- **Pomodoro** - Técnica Pomodoro para produtividade
- **Orçamentos** - Controle orçamentos por categoria

## Tech Stack

- **Frontend**: React Native 0.81 + Expo 54
- **Styling**: NativeWind (Tailwind CSS)
- **State Management**: TanStack Query + React Context
- **Backend**: tRPC + Express.js
- **Database**: MySQL + Drizzle ORM
- **Authentication**: OAuth2 + SecureStore
- **Real-time**: EventEmitter (upgradeable para Supabase Realtime)
- **Notifications**: expo-notifications

## Arquitetura

```
life-manager-app/
├── app/                    # React Native screens
│   ├── (tabs)/            # Tab-based navigation
│   ├── hooks/             # Custom hooks (useHabits, useTasks, etc.)
│   └── oauth/             # OAuth callback
├── server/                # Backend
│   ├── routers/           # tRPC routers (habits, tasks, goals, etc.)
│   ├── _core/             # Core utilities (trpc, realtime, env)
│   └── db.ts              # Database connection
├── drizzle/               # Database schema
├── components/            # Reusable components
├── lib/                   # Utilities
└── package.json
```

## Instalação

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Run on iOS
pnpm ios

# Run on Android
pnpm android

# Run on Web
pnpm web
```

## Variáveis de Ambiente

```bash
DATABASE_URL=mysql://user:password@localhost:3306/life_manager
OWNER_OPEN_ID=your-owner-open-id
```

## API Endpoints (tRPC)

Todos os endpoints são protegidos com autenticação:

- `trpc.habits.list()` - Listar hábitos
- `trpc.habits.create()` - Criar hábito
- `trpc.habits.update()` - Atualizar hábito
- `trpc.habits.delete()` - Deletar hábito
- `trpc.tasks.list()` - Listar tarefas
- `trpc.goals.list()` - Listar metas
- `trpc.notes.list()` - Listar notas
- ... e mais

## Real-time Sync

A aplicação suporta sincronização em tempo real através de:
1. **Polling** (padrão) - Atualiza a cada 5 segundos
2. **Supabase Realtime** (recomendado para produção)
3. **WebSockets** (customizável)

## Notificações Push

Configure lembretes automáticos para:
- Hábitos diários
- Tarefas vencidas
- Metas de progresso

## Desenvolvimento

### Adicionar novo módulo

1. Criar router em `server/routers/novo-modulo.ts`
2. Adicionar ao `server/routers.ts`
3. Criar hook em `app/hooks/use-novo-modulo.ts`
4. Criar screen em `app/(tabs)/novo-modulo.tsx`

### Testes

```bash
pnpm test
```

## Deployment

### Build para produção

```bash
pnpm build
```

### Publicar no Expo

```bash
eas build --platform all
eas submit --platform all
```

## Licença

MIT

## Suporte

Para reportar bugs ou sugerir features, abra uma issue no GitHub.
