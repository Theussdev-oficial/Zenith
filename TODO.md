# Life Manager App - TODO

## Autenticação & Onboarding
- [x] Tela de login/cadastro com OAuth
- [x] Autenticação com GitHub/Google
- [x] Contexto de autenticação (AuthContext)
- [x] Proteção de rotas (redireciona para login se não autenticado)

## Dashboard & Home
- [x] Screen home com resumo do dia
- [x] Estatísticas agregadas (hábitos, tarefas, metas)
- [x] Resumo financeiro (receitas, despesas, saldo)
- [x] Ações rápidas para navegar entre screens
- [x] Logout

## Hábitos
- [x] Screen de hábitos com lista
- [x] Criar novo hábito
- [x] Editar hábito
- [x] Deletar hábito
- [x] Marcar hábito como concluído
- [x] Rastrear logs de conclusão

## Tarefas
- [x] Screen de tarefas com lista
- [x] Criar nova tarefa
- [x] Editar tarefa
- [x] Deletar tarefa
- [x] Marcar tarefa como concluída
- [x] Filtrar por prioridade

## Metas
- [x] Screen de metas com lista
- [x] Criar nova meta
- [x] Editar meta
- [x] Deletar meta
- [x] Categorizar metas (saúde, finanças, carreira, pessoal, wellness, educação)

## Transações
- [x] Screen de transações com lista
- [x] Criar nova transação (receita/despesa)
- [x] Editar transação
- [x] Deletar transação
- [x] Categorizar transações
- [x] Rastrear método de pagamento

## Diário
- [x] Screen de diário com lista de entradas
- [x] Criar entrada de diário
- [x] Editar entrada
- [x] Deletar entrada
- [x] Rastrear humor (emojis)
- [x] Datar entradas

## Notas
- [x] Screen de notas com lista
- [x] Criar nota
- [x] Editar nota
- [x] Deletar nota
- [x] Categorizar notas

## Memórias
- [x] Screen de memórias com lista
- [x] Criar memória
- [x] Editar memória
- [x] Deletar memória
- [x] Categorizar por tipo (filme, música, livro, série, jogo, lugar, pessoa, momento, outro)
- [x] Adicionar avaliação/rating

## Pomodoro
- [x] Screen de Pomodoro com timer
- [x] Iniciar/pausar sessão
- [x] Resetar timer
- [x] Alternar entre trabalho (25min) e pausa (5min)
- [x] Salvar sessões concluídas
- [x] Exibir estatísticas

## Banco de Dados
- [x] Configurar PostgreSQL Supabase
- [x] Schema Drizzle ORM com todas as tabelas
- [x] Funções de CRUD para todas as entidades
- [x] Migrações de banco de dados

## API & tRPC
- [x] Configurar tRPC com routers
- [x] Conectar routers ao banco de dados
- [x] Hook use-api para consumir dados
- [x] Validação com Zod

## UI/UX
- [x] Design system com cores e temas
- [x] ScreenContainer com SafeArea
- [x] Componentes reutilizáveis
- [x] Modais para criar/editar
- [x] Loading states
- [x] Empty states

## Próximos Passos (Opcional)
- [ ] Notificações push para lembretes
- [ ] Sincronização em tempo real com Realtime
- [ ] Exportar dados (CSV, PDF)
- [ ] Temas customizáveis
- [ ] Modo offline com sincronização
- [ ] Compartilhar metas/hábitos com amigos
- [ ] Análises e gráficos de progresso
- [ ] Integração com calendário
- [ ] Backup automático
