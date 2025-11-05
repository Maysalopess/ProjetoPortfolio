# 📚 Guia do Usuário - Portfólio ADS

## Bem-vindo ao seu Portfólio Acadêmico!

Seu portfólio foi desenvolvido com as tecnologias mais modernas para apresentar sua jornada acadêmica em Análise e Desenvolvimento de Sistemas de forma profissional e atrativa.

### 🎯 Propósito

Este site permite que você compartilhe suas matérias cursadas, projetos desenvolvidos e competências adquiridas durante seu curso, criando um portfólio impressionante para recrutadores e colegas.

### ✨ Powered by Manus

**Stack Tecnológico:**
- **Frontend**: React 19 + TypeScript + Tailwind CSS 4 com componentes shadcn/ui
- **Backend**: Express 4 + tRPC 11 para APIs type-safe
- **Banco de Dados**: MySQL com Drizzle ORM
- **Autenticação**: Manus OAuth integrado
- **Deployment**: Auto-scaling infrastructure com global CDN

---

## 📖 Usando Seu Website

### 1️⃣ Navegação Principal

Seu site possui 5 seções principais acessíveis pelo menu no topo:

- **"Home"** - Página inicial com sua apresentação pessoal
- **"Sobre"** - Sua trajetória acadêmica e objetivos profissionais
- **"Matérias"** - Grid interativo com todas as disciplinas de 2025
- **"Projetos"** - Galeria com seus projetos práticos
- **"Contato"** - Formulário para receber mensagens

### 2️⃣ Explorando Matérias

Na página "Matérias", você encontrará todas as 13 disciplinas de 2025 organizadas em cards:

1. Clique em **"Ver Detalhes"** em qualquer card de matéria
2. Uma janela modal abrirá mostrando informações completas:
   - Nome da matéria e professor responsável
   - Conteúdo estudado
   - Projetos e atividades realizadas
   - Tecnologias aprendidas
   - Competências desenvolvidas
3. Clique **"Fechar"** para voltar à lista

### 3️⃣ Visualizando Projetos

Na página "Projetos", você pode:

1. Ver cards com imagens dos seus projetos
2. Clicar em **"GitHub"** para acessar o código-fonte
3. Clicar em **"Demo"** para ver o projeto funcionando
4. Clicar em **"Vídeo"** para assistir demonstração

### 4️⃣ Entrando em Contato

Na página "Contato", você pode:

1. Preencher o formulário com "Nome", "Email" e "Mensagem"
2. Clicar **"Enviar Mensagem"** para submeter
3. Acessar seus links sociais (LinkedIn, GitHub)
4. Encontrar seu email e telefone para contato direto

### 5️⃣ Recursos Especiais

- **Botão "Voltar ao Topo"**: Aparece automaticamente ao rolar a página (canto inferior direito)
- **Design Responsivo**: Funciona perfeitamente em celular, tablet e desktop
- **Animações Suaves**: Transições elegantes ao navegar

---

## 🛠️ Gerenciando Seu Website

### Atualizando Informações Pessoais

Para modificar suas informações (nome, email, telefone, links sociais):

1. Acesse o **Management UI** (painel de gerenciamento)
2. Vá para **Settings** → **Secrets**
3. Atualize as variáveis de ambiente conforme necessário
4. Reinicie o servidor para aplicar mudanças

### Adicionando Novas Matérias

Para adicionar matérias de 2024 ou outras informações:

1. Acesse o **Management UI**
2. Vá para **Database**
3. Selecione a tabela `subjects`
4. Clique **"Add Row"** e preencha os dados
5. Salve as alterações

### Adicionando Projetos

Para adicionar novos projetos à galeria:

1. Acesse o **Management UI**
2. Vá para **Database**
3. Selecione a tabela `projects`
4. Clique **"Add Row"** e preencha:
   - Título do projeto
   - Descrição
   - URL da imagem
   - Links para GitHub, Demo e Vídeo
   - Tecnologias utilizadas
5. Salve as alterações

### Editando Conteúdo do Portfólio

Para atualizar sua bio, trajetória e objetivos:

1. Acesse o **Management UI**
2. Vá para **Database**
3. Selecione a tabela `portfolioInfo`
4. Edite os campos:
   - `aboutMe` - Sobre você
   - `academicTrajectory` - Sua trajetória
   - `professionalObjectives` - Seus objetivos
   - `inspirationalQuote` - Frase inspiradora
5. Salve as alterações

---

## 🎨 Personalizando o Design

### Mudando Cores

As cores do site podem ser customizadas editando o arquivo `client/src/index.css`. As principais cores são:

- Azul Claro: Primária
- Lilás: Acentos
- Verde Menta: Destaques

### Mudando Tipografia

A tipografia usa as fontes Google Fonts: **Poppins** e **Inter**. Para mudar, edite `client/index.html`.

### Adicionando Logo Personalizado

1. Acesse o **Management UI**
2. Vá para **Settings** → **General**
3. Atualize **VITE_APP_LOGO** com URL da sua logo
4. Reinicie o servidor

---

## 📊 Monitorando Seu Site

### Dashboard de Análise

No **Management UI**, acesse **Dashboard** para ver:

- Número de visitantes (UV - Unique Visitors)
- Visualizações de página (PV - Page Views)
- Gráficos de tráfego
- Informações de desempenho

### Verificando Status

1. Acesse o **Management UI**
2. Vá para **Dashboard**
3. Verifique se o servidor está "running"
4. Confirme que o banco de dados está conectado

---

## 🌐 Publicando Seu Site

Quando estiver pronto para publicar:

1. Acesse o **Management UI**
2. Clique no botão **"Publish"** (canto superior direito)
3. Seu site será publicado com um domínio automático
4. Você pode configurar domínio customizado em **Settings** → **Domains**

---

## 🔒 Segurança

### Proteção de Dados

- Suas informações pessoais são armazenadas com segurança no banco de dados
- Senhas são criptografadas
- Conexão SSL/TLS é obrigatória

### Backup

Faça backup regular do seu banco de dados através do **Management UI** → **Database**.

---

## ❓ Perguntas Frequentes

**P: Como adiciono mais matérias de 2024?**  
R: Vá ao Management UI → Database → subjects e adicione novas linhas com ano = 2024.

**P: Posso mudar o domínio do site?**  
R: Sim! Acesse Settings → Domains para configurar um domínio customizado.

**P: Como faço backup dos dados?**  
R: Use o Management UI → Database para exportar seus dados.

**P: O formulário de contato envia emails?**  
R: Atualmente, as mensagens são armazenadas. Para email automático, configure integração SMTP.

---

## 📞 Próximos Passos

Parabéns! Seu portfólio está pronto! Agora você pode:

1. ✅ Personalizar suas informações pessoais
2. ✅ Adicionar seus projetos
3. ✅ Compartilhar com recrutadores
4. ✅ Atualizar regularmente com novos aprendizados

**Fale com Manus AI anytime para solicitar mudanças, adicionar novas funcionalidades ou melhorar seu portfólio!**

---

**Versão**: 1.0  
**Última atualização**: Novembro 2025
