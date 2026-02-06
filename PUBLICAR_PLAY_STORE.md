# 🚀 Como Publicar Zenith na Google Play Store

Guia completo e detalhado para publicar sua aplicação Zenith na Play Store.

## 📋 Pré-requisitos

Antes de começar, você precisa ter:

- Conta Google Play Developer ($25 USD - pagamento único)
- Computador com Node.js instalado
- Expo CLI instalado
- Git instalado
- Android SDK (opcional, Expo cuida disso)

## 🔑 PASSO 1: Criar Conta Google Play Developer

### 1.1 Acessar Google Play Console

1. Abra https://play.google.com/console
2. Clique em **"Criar conta"** ou faça login com sua conta Google
3. Aceite os termos de desenvolvedor
4. Pague a taxa de $25 USD (cartão de crédito)

### 1.2 Informações da Conta

Preencha:
- Nome completo: Matheus Paulo F. Santana
- Email: mathz.devs@gmail.com
- Endereço
- Telefone
- Aceite os acordos

**Tempo estimado**: 5-10 minutos

---

## 🏢 PASSO 2: Criar Aplicação no Google Play Console

### 2.1 Criar Nova Aplicação

1. No Google Play Console, clique em **"Criar aplicação"**
2. Preencha os dados:

| Campo | Valor |
|-------|-------|
| Nome do app | Zenith |
| Idioma padrão | Português (Brasil) |
| Tipo de app | Aplicativo |
| Categoria | Produtividade |
| Classificação etária | 12+ |

3. Clique em **"Criar"**

### 2.2 Aceitar Termos

- Leia e aceite a Política de Conteúdo
- Clique em **"Confirmar"**

**Tempo estimado**: 2-3 minutos

---

## 🔐 PASSO 3: Configurar Assinatura Digital

A assinatura digital é obrigatória para publicar na Play Store.

### 3.1 Opção A: Deixar Google Gerenciar (Recomendado)

**Passo 1**: No Google Play Console, vá para **Configurações > Segurança > Assinatura de app**

**Passo 2**: Clique em **"Usar assinatura gerenciada pelo Google Play"**

**Passo 3**: Confirme

Vantagem: Google gerencia a chave para você. Se perder, Google recupera.

### 3.2 Opção B: Criar Sua Própria Chave

Se quiser controlar a chave:

```bash
# Gerar keystore (primeira vez)
keytool -genkey -v -keystore ~/zenith-release-key.jks \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias zenith-key

# Preencha as informações:
# - Senha do keystore: [sua_senha_segura]
# - Nome: Matheus Paulo F. Santana
# - Organização: Zenith
# - Cidade: [sua_cidade]
# - Estado: [seu_estado]
# - País: BR
# - Alias: zenith-key
# - Senha do alias: [sua_senha_segura]
```

**⚠️ IMPORTANTE**: Guarde a senha em local seguro! Se perder, não conseguirá atualizar o app.

---

## 🏗️ PASSO 4: Fazer Build do APK/AAB

### 4.1 Instalar EAS CLI

```bash
npm install -g eas-cli
```

### 4.2 Login no Expo

```bash
eas login
```

Faça login com sua conta Expo (ou crie uma em https://expo.dev)

### 4.3 Configurar Build

```bash
cd ~/life-manager-app
eas build --platform android --setup
```

Siga as instruções:
- Escolha **"Managed Credentials"** (deixar Google gerenciar)
- Ou escolha **"Local Credentials"** (sua chave)

### 4.4 Fazer Build

```bash
# Build AAB (recomendado para Play Store)
eas build --platform android --app-variant release
```

**Tempo estimado**: 10-15 minutos

Você receberá um link para download do AAB quando terminar.

### 4.5 Baixar o AAB

1. Acesse o link fornecido
2. Baixe o arquivo `.aab` (Android App Bundle)
3. Salve em local seguro

---

## 📸 PASSO 5: Preparar Assets (Imagens e Descrição)

### 5.1 Ícone do App

Você já tem! Localizado em: `assets/images/icon.png`

**Requisitos**:
- Dimensão: 512 x 512 px ✅
- Formato: PNG ✅
- Sem cantos arredondados ✅

### 5.2 Screenshots

Crie 2-8 screenshots mostrando as principais funcionalidades:

**Dimensões**: 1080 x 1920 px (ou 1440 x 2560 para tablet)

**Sugestões de screenshots**:
1. Home com dashboard
2. Hábitos com check-in
3. Tarefas e metas
4. Financeiro com gráficos
5. Diário com mood
6. Configurações

**Ferramentas para criar**:
- Android Emulator (Expo)
- Seu próprio dispositivo Android
- Ferramentas online como Figma

### 5.3 Descrição Breve

Máximo 80 caracteres:
```
Gerencie sua vida: hábitos, tarefas, metas, finanças
```

### 5.4 Descrição Completa

Máximo 4000 caracteres:

```
Zenith - Seu Assistente Pessoal de Vida

Transforme sua vida com Zenith, o aplicativo completo para gerenciar 
todos os aspectos da sua rotina.

✨ FUNCIONALIDADES:

🎯 Hábitos - Rastreie hábitos diários com check-in visual
✅ Tarefas - Organize tarefas por prioridade e data
🎪 Metas - Defina e acompanhe metas de longo prazo
💰 Financeiro - Controle gastos e receitas com gráficos
📔 Diário - Registre seus pensamentos e sentimentos
📝 Notas - Guarde notas importantes com tags
⏱️ Pomodoro - Técnica de produtividade integrada
💾 Memórias - Guarde filmes, músicas, livros que amou

🎨 DESIGN MINIMALISTA
Interface limpa e intuitiva, fácil de usar

📊 GRÁFICOS INTELIGENTES
Visualize seu progresso com gráficos de análise

🔒 DADOS PRIVADOS
Seus dados permanecem no seu dispositivo

⚡ FUNCIONA OFFLINE
Use sem internet, sincronize quando conectar

🌙 TEMA ESCURO
Modo escuro para conforto visual

Comece hoje a transformar sua vida!

Desenvolvido por: Matheus Paulo F. Santana
GitHub: github.com/Theussdev-oficial
```

---

## 📤 PASSO 6: Fazer Upload na Play Store

### 6.1 Acessar Página de Produção

1. No Google Play Console, vá para **Produção > Versões**
2. Clique em **"Criar nova versão"**

### 6.2 Upload do AAB

1. Clique em **"Fazer upload"**
2. Selecione o arquivo `.aab` que você baixou
3. Aguarde o upload (pode levar alguns minutos)

### 6.3 Preencher Informações

**Título do app**:
```
Zenith
```

**Descrição breve**:
```
Gerencie sua vida: hábitos, tarefas, metas, finanças
```

**Descrição completa**:
```
[Use o texto da seção 5.4 acima]
```

**Notas de lançamento**:
```
Versão 1.0.0 - Lançamento inicial

Funcionalidades:
- Rastreamento de hábitos
- Gerenciamento de tarefas e metas
- Controle financeiro
- Diário com mood tracking
- Sistema de notas
- Técnica Pomodoro
- Memórias pessoais
- Configurações personalizáveis
```

---

## 🖼️ PASSO 7: Adicionar Screenshots e Ícone

### 7.1 Ícone do App

1. Vá para **Loja > Listagem de apps**
2. Clique em **"Ícone do app"**
3. Faça upload de `assets/images/icon.png`
4. Clique em **"Salvar"**

### 7.2 Screenshots

1. Vá para **Loja > Listagem de apps > Screenshots**
2. Clique em **"Adicionar screenshot"**
3. Faça upload de seus 2-8 screenshots
4. Adicione texto descritivo em cada (opcional)
5. Clique em **"Salvar"**

### 7.3 Imagem em Destaque (Opcional)

1. Clique em **"Imagem em destaque"**
2. Faça upload de uma imagem 1024 x 500 px
3. Clique em **"Salvar"**

---

## 📋 PASSO 8: Preencher Informações Adicionais

### 8.1 Classificação de Conteúdo

1. Vá para **Loja > Classificação de conteúdo**
2. Preencha o questionário:
   - Violência: Nenhuma
   - Linguagem: Nenhuma
   - Conteúdo sexual: Nenhum
   - Álcool/Tabaco: Nenhum
3. Clique em **"Salvar"**

### 8.2 Política de Privacidade

1. Vá para **Loja > Listagem de apps**
2. Clique em **"Política de privacidade"**
3. Cole o link: `https://seu-site.com/privacy` ou `https://github.com/Theussdev-oficial/zenith/blob/main/PRIVACY_POLICY.md`
4. Clique em **"Salvar"**

### 8.3 Email de Contato

1. Vá para **Configurações > Informações da loja**
2. Preencha:
   - Email de suporte: mathz.devs@gmail.com
   - Website: https://github.com/Theussdev-oficial
   - Telefone: [opcional]
3. Clique em **"Salvar"**

---

## 🧪 PASSO 9: Teste Interno (Opcional mas Recomendado)

### 9.1 Criar Teste Interno

1. Vá para **Testes > Teste interno**
2. Clique em **"Criar nova versão"**
3. Faça upload do mesmo AAB
4. Clique em **"Salvar"**

### 9.2 Convidar Testadores

1. Clique em **"Gerenciar testadores"**
2. Adicione emails (seus amigos/família)
3. Compartilhe o link de teste
4. Aguarde feedback por 24-48 horas

### 9.3 Verificar Feedback

- Testadores instalam via link
- Relatam bugs ou problemas
- Você corrige e faz novo build se necessário

---

## ✅ PASSO 10: Revisar e Enviar para Publicação

### 10.1 Verificar Tudo

Antes de enviar, confirme:

- [ ] AAB enviado
- [ ] Ícone adicionado (512x512)
- [ ] 2+ screenshots adicionados
- [ ] Descrição breve preenchida
- [ ] Descrição completa preenchida
- [ ] Notas de lançamento preenchidas
- [ ] Classificação de conteúdo completa
- [ ] Política de privacidade adicionada
- [ ] Email de contato preenchido

### 10.2 Enviar para Revisão

1. Vá para **Produção > Versões**
2. Clique em **"Revisar"**
3. Leia o resumo
4. Clique em **"Confirmar e enviar para revisão"**

### 10.3 Aguardar Aprovação

- **Tempo estimado**: 2-24 horas
- Você receberá email quando aprovado/rejeitado
- Se rejeitado, corrija os problemas e resubmeta

---

## 🎉 PASSO 11: Seu App Está Publicado!

Quando aprovado:

1. Seu app aparece na Play Store
2. Compartilhe o link: `https://play.google.com/store/apps/details?id=space.manus.zenith.app`
3. Monitore avaliações e comentários
4. Responda a feedback dos usuários

---

## 🔄 Atualizações Futuras

Para lançar versões atualizadas:

1. Atualize `versionCode` em `app.config.ts`
2. Execute `eas build --platform android --app-variant release`
3. Faça upload do novo AAB
4. Preencha notas de lançamento
5. Envie para revisão

---

## 🆘 Troubleshooting

### Erro: "Invalid APK/AAB"

**Solução**: Certifique-se de fazer upload de um `.aab`, não `.apk`

### Erro: "Assinatura inválida"

**Solução**: Reconfigure a assinatura em **Configurações > Segurança**

### Erro: "Conteúdo não permitido"

**Solução**: Revise a Política de Conteúdo e corrija

### App rejeitado na revisão

**Solução**: Leia o email com motivo da rejeição e corrija

---

## 📞 Suporte

Se tiver dúvidas:

- Email: mathz.devs@gmail.com
- GitHub: https://github.com/Theussdev-oficial
- LinkedIn: https://www.linkedin.com/in/matheus-paulo-f-santana-70429a366

---

## ✨ Parabéns!

Você publicou Zenith na Play Store! 🎉

Agora é hora de:
1. Compartilhar com amigos e família
2. Pedir avaliações positivas
3. Responder a feedback dos usuários
4. Planejar atualizações futuras

**Boa sorte! 🚀**

---

**Desenvolvido por**: Matheus Paulo F. Santana  
**Data**: 6 de fevereiro de 2026  
**Versão**: 1.0.0
