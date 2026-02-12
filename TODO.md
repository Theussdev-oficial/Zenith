# Life Manager App - TODO

## Database & Backend Integration
- [x] Configurar PostgreSQL Supabase
- [x] Instalar dependências (postgres, pg, drizzle-orm)
- [x] Atualizar drizzle.config.ts para PostgreSQL
- [x] Criar arquivo database.ts com inicialização
- [x] Atualizar server/_core/index.ts para inicializar banco
- [ ] Executar migrações do banco (quando em produção)
- [ ] Testar conexão com banco de dados

## Core Features - Hábitos
- [ ] Listar hábitos do usuário
- [ ] Criar novo hábito
- [ ] Editar hábito existente
- [ ] Deletar hábito
- [ ] Registrar conclusão de hábito
- [ ] Visualizar histórico de hábitos
- [ ] Calcular streak de hábitos

## Core Features - Tarefas
- [ ] Listar tarefas do usuário
- [ ] Criar nova tarefa
- [ ] Editar tarefa existente
- [ ] Deletar tarefa
- [ ] Marcar tarefa como concluída
- [ ] Filtrar tarefas por status

## Core Features - Metas
- [ ] Listar metas do usuário
- [ ] Criar nova meta
- [ ] Editar meta existente
- [ ] Deletar meta
- [ ] Rastrear progresso da meta
- [ ] Visualizar metas concluídas

## Core Features - Transações Financeiras
- [ ] Listar transações
- [ ] Criar nova transação (receita/despesa)
- [ ] Editar transação
- [ ] Deletar transação
- [ ] Categorizar transações
- [ ] Gerar relatório de gastos

## Core Features - Diário
- [ ] Listar entradas de diário
- [ ] Criar nova entrada
- [ ] Editar entrada existente
- [ ] Deletar entrada
- [ ] Buscar por data
- [ ] Buscar por conteúdo

## Core Features - Notas
- [ ] Listar notas
- [ ] Criar nova nota
- [ ] Editar nota existente
- [ ] Deletar nota
- [ ] Organizar notas por categorias

## Core Features - Pomodoro
- [ ] Criar sessão Pomodoro
- [ ] Iniciar/pausar/parar sessão
- [ ] Rastrear sessões concluídas
- [ ] Visualizar estatísticas de produtividade

## Core Features - Memórias
- [ ] Listar memórias
- [ ] Criar nova memória
- [ ] Editar memória existente
- [ ] Deletar memória
- [ ] Categorizar memórias

## Core Features - Orçamentos
- [ ] Listar orçamentos
- [ ] Criar novo orçamento
- [ ] Editar orçamento existente
- [ ] Deletar orçamento
- [ ] Rastrear gastos contra orçamento

## UI/UX - Screens
- [ ] Home screen com dashboard
- [ ] Tela de hábitos
- [ ] Tela de tarefas
- [ ] Tela de metas
- [ ] Tela de transações
- [ ] Tela de diário
- [ ] Tela de notas
- [ ] Tela de Pomodoro
- [ ] Tela de memórias
- [ ] Tela de orçamentos
- [ ] Tela de perfil/configurações

## Authentication & User
- [ ] Implementar login com OAuth
- [ ] Implementar logout
- [ ] Gerenciar sessão do usuário
- [ ] Perfil do usuário

## Testing
- [ ] Testes unitários para funções do banco
- [ ] Testes de integração para APIs
- [ ] Testes de UI para screens principais

## Deployment
- [ ] Configurar variáveis de ambiente em produção
- [ ] Executar migrações em produção
- [ ] Testar em staging
- [ ] Deploy em produção
