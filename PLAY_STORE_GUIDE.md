# Guia de Publicação na Google Play Store

## 📋 Checklist de Pré-Publicação

### Configuração do Projeto
- [ ] `app.config.ts` atualizado com nome correto
- [ ] Versão do app definida (versionCode e versionName)
- [ ] Bundle ID único configurado
- [ ] Ícone do app (512x512px) criado
- [ ] Splash screen configurado
- [ ] Cores e tema finalizados

### Código
- [ ] Sem erros TypeScript
- [ ] Sem console.logs em produção
- [ ] Todas as funcionalidades testadas
- [ ] Performance otimizada
- [ ] Sem memory leaks

### Documentação
- [ ] README.md completo
- [ ] DATABASE.md descrevendo dados
- [ ] PRIVACY_POLICY.md pronto
- [ ] TERMS_OF_SERVICE.md pronto
- [ ] Changelog atualizado

### Testes
- [ ] Testado em múltiplos dispositivos
- [ ] Testado em diferentes versões Android
- [ ] Testado modo offline
- [ ] Testado com dados reais

## 🔑 Passo 1: Criar Conta Google Play Developer

1. Acesse [Google Play Console](https://play.google.com/console)
2. Clique em "Criar conta"
3. Pague taxa de registro ($25 USD)
4. Preencha informações de contato
5. Aceite acordos de desenvolvedor

## 📱 Passo 2: Criar Aplicação

1. No Google Play Console, clique em "Criar aplicação"
2. Preencha:
   - **Nome do app**: "Life Manager"
   - **Idioma padrão**: Português (Brasil)
   - **Tipo de app**: Aplicativo
   - **Categoria**: Produtividade
   - **Classificação etária**: 12+

3. Clique em "Criar"

## 🔐 Passo 3: Configurar Assinatura

### Gerar Chave de Assinatura

```bash
# Gerar keystore (primeira vez)
keytool -genkey -v -keystore ~/my-release-key.jks \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias my-key-alias

# Salvar informações:
# - Senha do keystore: [sua_senha]
# - Alias: my-key-alias
# - Senha do alias: [sua_senha]
```

### Configurar EAS Build

```bash
# Login no Expo
eas login

# Configurar build para Android
eas build --platform android --setup

# Seguir instruções para configurar keystore
```

## 🏗️ Passo 4: Build para Produção

```bash
# Build AAB (recomendado para Play Store)
eas build --platform android --app-variant release

# Ou build APK
eas build --platform android --app-variant release --output app.apk
```

**Tempo estimado**: 10-15 minutos

## 📸 Passo 5: Preparar Assets

### Ícone do App
- Dimensão: 512 x 512 px
- Formato: PNG ou JPEG
- Sem cantos arredondados
- Sem transparência

### Screenshots
Mínimo 2, máximo 8 por idioma

**Dimensões recomendadas**:
- Telefone: 1080 x 1920 px
- Tablet: 1440 x 2560 px

**Sugestões de screenshots**:
1. Home com dashboard
2. Hábitos com check-in
3. Tarefas e metas
4. Financeiro com gráficos
5. Diário com mood
6. Configurações

### Descrição Breve
Máximo 80 caracteres:
```
Gerencie sua vida: hábitos, tarefas, metas, finanças
```

### Descrição Completa
Máximo 4000 caracteres:
```
Life Manager é seu assistente pessoal para gerenciar todos os 
aspectos da sua vida.

✨ Funcionalidades:
• Rastreie hábitos diários com check-in visual
• Organize tarefas por prioridade
• Defina e acompanhe metas de longo prazo
• Controle suas finanças com gráficos
• Registre seu diário com mood tracking
• Guarde memórias importantes
• Técnicas de produtividade (Pomodoro)
• Sincronização automática de dados

🎨 Design minimalista e intuitivo
📊 Gráficos para visualizar progresso
🔒 Seus dados permanecem privados
⚡ Funciona offline

Comece hoje a transformar sua vida!
```

## 🎯 Passo 6: Preencher Informações na Play Store

1. **Informações do App**
   - Nome: Life Manager
   - Descrição breve: [ver acima]
   - Descrição completa: [ver acima]
   - Idiomas: Português (Brasil), Inglês

2. **Gráficos**
   - Ícone: 512x512px
   - Screenshots: 1080x1920px (mínimo 2)
   - Vídeo promocional: [opcional]

3. **Categoria**
   - Tipo: Aplicativo
   - Categoria: Produtividade
   - Classificação etária: 12+

4. **Contato**
   - Email de suporte: matheus@lifemanager.app
   - Website: [seu site]
   - Política de privacidade: [link]

## 📋 Passo 7: Configurar Lançamento

1. **Versão**
   - Versão: 1.0.0
   - Código de versão: 1

2. **Arquivo**
   - Upload do AAB (Android App Bundle)
   - Tamanho máximo: 100MB

3. **Testes**
   - Selecione "Teste interno" para testar primeiro
   - Convide testadores (emails)
   - Aguarde feedback por 24-48 horas

## 🧪 Passo 8: Teste Interno (Opcional)

1. Clique em "Teste Interno"
2. Crie uma versão de teste
3. Convide testadores:
   - Clique em "Gerenciar testadores"
   - Adicione emails
   - Compartilhe link de teste

4. Testadores recebem email com link para instalar

## 🚀 Passo 9: Submeter para Revisão

1. Vá para "Produção"
2. Crie uma nova versão
3. Upload do AAB
4. Preencha todas as informações obrigatórias
5. Clique em "Revisar"
6. Clique em "Confirmar e enviar para revisão"

**Tempo de revisão**: 2-24 horas (geralmente)

## ✅ Passo 10: Após Aprovação

1. Seu app aparecerá na Play Store
2. Compartilhe link: `https://play.google.com/store/apps/details?id=space.manus.life.manager.app`
3. Monitore avaliações e comentários
4. Responda a feedback dos usuários

## 🔄 Atualizações Futuras

Para lançar atualizações:

1. Atualize `versionCode` em `app.config.ts`
2. Execute `eas build --platform android --app-variant release`
3. Upload do novo AAB no Google Play Console
4. Preencha notas de lançamento
5. Envie para revisão

## 📊 Monitoramento

No Google Play Console, monitore:

- **Instalações**: Número de downloads
- **Avaliações**: Rating e comentários
- **Crashes**: Erros reportados
- **Retenção**: Usuários ativos
- **Receita**: Se monetizado

## 💰 Monetização (Opcional)

Para monetizar seu app:

1. Configure Google AdMob
2. Adicione anúncios (banner, intersticial, rewarded)
3. Ou implemente compras in-app

## 🚨 Possíveis Motivos de Rejeição

- Conteúdo inadequado
- Violação de direitos autorais
- Bugs ou crashes
- Política de privacidade ausente
- Permissões não justificadas
- Conteúdo enganoso

## 📞 Suporte

Se seu app for rejeitado:

1. Leia feedback do Google
2. Corrija problemas
3. Resubmeta para revisão
4. Contate suporte Google Play se necessário

## 📚 Recursos Úteis

- [Google Play Console Help](https://support.google.com/googleplay/android-developer)
- [App Policies](https://play.google.com/about/developer-content-policy/)
- [Expo Deployment](https://docs.expo.dev/deploy/submit-to-app-stores/)

---

**Desenvolvedor**: Matheus P. F. Santana  
**Email**: mathz.devs@gmail.com  
**GitHub**: [Theussdev-oficial](https://github.com/Theussdev-oficial)  
**LinkedIn**: [Matheus Paulo F. Santana](https://www.linkedin.com/in/matheus-paulo-f-santana-70429a366?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app)  
**Última atualização**: 6 de fevereiro de 2026

**Boa sorte com seu lançamento! 🚀**
