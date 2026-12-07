# Organizaê
### Plataforma de organização acadêmica

O **Organizaê** é um protótipo web acadêmico desenvolvido para centralizar o acompanhamento de atividades, disciplinas e prazos de estudantes em uma única interface. A aplicação reúne recursos de planejamento e consulta em telas próprias para autenticação, visão geral, atividades, disciplinas, calendário e perfil.

O projeto foi desenvolvido com **HTML5, CSS3 e JavaScript puro**, sem framework JavaScript, servidor de aplicação ou banco de dados remoto.

> **Contexto acadêmico:** Projeto de UX - curso de Análise e Desenvolvimento de Sistemas (ADS), UNIFIP, período 2026.2.

---

## 1. Objetivo do projeto

Oferecer uma interface simples e responsiva para que o estudante possa organizar sua rotina acadêmica, registrar disciplinas, acompanhar atividades e consultar seus prazos.

O sistema foi estruturado em páginas independentes, com estilos compartilhados e scripts JavaScript separados por responsabilidade.

## 2. Funcionalidades

### 2.1. Acesso e cadastro
- Cadastro de usuário com nome, e-mail, instituição, curso e senha.
- Validação dos campos obrigatórios.
- Verificação do formato do e-mail.
- Validação de senha com pelo menos oito caracteres, incluindo letras e números.
- Confirmação de senha.
- Impedimento de cadastro com e-mail já registrado.
- Login por e-mail e senha.
- Opção para manter a sessão no navegador.
- Opção para mostrar ou ocultar a senha nos campos compatíveis.

### 2.2. Painel inicial (Dashboard)
- Saudação personalizada com o primeiro nome do usuário.
- Indicadores de atividades cadastradas, pendentes, concluídas e próximas.
- Percentual de conclusão das atividades.
- Listagem das próximas atividades pendentes.
- Resumo da organização da semana.

### 2.3. Atividades
- Cadastro e edição de atividades.
- Associação de uma atividade a uma disciplina cadastrada.
- Registro de título, descrição, data de entrega, prioridade e situação.
- Conclusão e reabertura de atividades.
- Exclusão mediante confirmação.
- Pesquisa por texto.
- Filtros por situação e disciplina.
- Ordenação por prazo, prioridade ou data de cadastro.
- Identificação automática de atividades atrasadas com base na data atual.

### 2.4. Disciplinas
- Cadastro de disciplinas.
- Registro do nome, professor e código da disciplina.
- Edição de disciplinas existentes.
- Exibição da quantidade de atividades vinculadas.
- Impedimento de exclusão de uma disciplina que possua atividades vinculadas.
- Verificação para evitar o cadastro de disciplinas com nomes repetidos para o mesmo usuário.

### 2.5. Calendário
- Exibição mensal em grade semanal.
- Navegação entre meses.
- Atalho para retornar ao mês atual.
- Identificação dos dias que possuem atividades.
- Seleção de um dia para consultar suas atividades.
- Exibição da disciplina, prioridade e situação das atividades do dia.

### 2.6. Perfil
- Exibição do nome e do e-mail da conta.
- Consulta e atualização do nome, instituição e curso.
- Exibição de mensagem após a atualização dos dados.
- Encerramento da sessão.

---

## 3. Tecnologias utilizadas

| Tecnologia | Aplicação no projeto |
|---|---|
| HTML5 | Estrutura e conteúdo das páginas |
| CSS3 | Identidade visual, componentes, layout e responsividade |
| JavaScript (ES6+) | Validações, interações, regras de negócio e atualização dinâmica das telas |
| Web Storage API | Persistência local dos dados e gerenciamento de sessão |
| Google Fonts | Carregamento das famílias tipográficas DM Sans e Manrope |

O projeto não exige instalação de dependências via npm e não utiliza processo de compilação (*build*).

---

## 4. Estrutura de diretórios

A organização dos arquivos está dividida em três pastas principais:

```text
organizae/
│
├── index.html
├── css/
│   └── styles.css
│
├── html/
│   ├── cadastro.html
│   ├── dashboard.html
│   ├── atividades.html
│   ├── disciplinas.html
│   ├── calendario.html
│   └── perfil.html
│
├── js/
│   ├── activities.js
│   ├── app.js
│   ├── auth.js
│   ├── calendar.js
│   ├── dashboard.js
│   ├── profile.js
│   ├── storage.js
│   └── subjects.js
│
└── README.md
```

### 4.1. Página inicial

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Tela de login e ponto de entrada do GitHub Pages |

### 4.2. Diretório `html/`

Contém as páginas da aplicação:

| Arquivo | Responsabilidade |
|---|---|
| `cadastro.html` | Cadastro de usuário |
| `dashboard.html` | Painel inicial e indicadores |
| `atividades.html` | Gerenciamento de atividades |
| `disciplinas.html` | Gerenciamento de disciplinas |
| `calendario.html` | Calendário acadêmico |
| `perfil.html` | Informações e dados do usuário |

### 4.3. Diretório `css/`

| Arquivo | Responsabilidade |
|---|---|
| `styles.css` | Estilos globais, identidade visual, componentes, telas e regras responsivas |

### 4.4. Diretório `js/`

| Arquivo | Responsabilidade |
|---|---|
| `auth.js` | Cadastro, login, validações e controle de senha |
| `app.js` | Controle de acesso às páginas, navegação, encerramento de sessão e funções auxiliares compartilhadas |
| `storage.js` | Leitura, gravação e gerenciamento dos dados no armazenamento do navegador |
| `dashboard.js` | Indicadores, progresso, próximas atividades e resumo semanal |
| `activities.js` | Cadastro, edição, filtros, ordenação, conclusão e exclusão de atividades |
| `subjects.js` | Cadastro, edição, listagem e exclusão protegida de disciplinas |
| `calendar.js` | Navegação do calendário e consulta das atividades por data |
| `profile.js` | Carregamento e atualização das informações do perfil |

---

## 5. Como executar o projeto

### Requisitos
- Computador com navegador atualizado.
- Visual Studio Code ou editor de código equivalente.
- Extensão **Live Server** no Visual Studio Code (recomendada).

### Passo a passo

1. Baixe e extraia a pasta do projeto.
2. Abra a pasta `organizae` no Visual Studio Code.
3. Instale a extensão Live Server, caso ainda não esteja instalada.
4. Na raiz do projeto, localize o arquivo `index.html`.
5. Clique com o botão direito sobre o arquivo e selecione **Open with Live Server**.
6. O navegador abrirá a tela de login.
7. Acesse a opção de cadastro para criar uma conta e, em seguida, utilize o sistema.

**Página inicial:** `index.html`

Como o projeto não possui etapa de compilação, não é necessário executar comandos de instalação ou inicialização pelo terminal.

> Recomenda-se utilizar um servidor local, como o Live Server, em vez de abrir os arquivos diretamente pelo sistema de arquivos do computador.

---

## 6. Fluxo básico de utilização

1. **Criar uma conta:** preencher os dados solicitados na tela de cadastro.
2. **Acessar o sistema:** entrar com o e-mail e a senha cadastrados.
3. **Cadastrar disciplinas:** adicionar as matérias que serão utilizadas na organização acadêmica.
4. **Cadastrar atividades:** registrar as tarefas e associá-las às respectivas disciplinas.
5. **Acompanhar o Dashboard:** consultar os indicadores, o progresso e as próximas entregas.
6. **Consultar o calendário:** selecionar datas e visualizar as atividades correspondentes.
7. **Atualizar o perfil:** consultar ou modificar os dados pessoais disponíveis.

**Observação:** é necessário cadastrar pelo menos uma disciplina antes de cadastrar uma atividade.

---

## 7. Armazenamento e gerenciamento de dados

O projeto utiliza a **Web Storage API** para armazenar informações no próprio navegador.

O arquivo `js/storage.js` centraliza as operações de leitura e gravação.

| Armazenamento | Finalidade |
|---|---|
| `localStorage` | Armazenamento de usuários, atividades, disciplinas e sessão persistente |
| `sessionStorage` | Armazenamento da sessão temporária, quando o usuário não escolhe manter o acesso |

As informações são armazenadas no navegador utilizado. Portanto:

- Os dados não são enviados para um banco de dados remoto.
- Os dados não são sincronizados automaticamente entre dispositivos ou navegadores.
- A limpeza dos dados do navegador pode remover as informações cadastradas.
- Uma sessão persistente permanece no navegador até ser encerrada ou removida.
- A opção de sessão temporária mantém o acesso apenas durante a sessão do navegador.

O projeto utiliza as seguintes chaves de armazenamento local:

| Chave | Conteúdo |
|---|---|
| `organizae_users` | Contas cadastradas |
| `organizae_session` | Sessão persistente, quando aplicável |
| `organizae_activities` | Atividades cadastradas |
| `organizae_subjects` | Disciplinas cadastradas |

As atividades e disciplinas possuem identificação do usuário responsável, permitindo que a interface apresente os registros associados à conta em uso.

---

## 8. Limitações e considerações de segurança

O Organizaê é um **protótipo acadêmico front-end**. Seu armazenamento e sua autenticação são demonstrativos e não devem ser considerados mecanismos de segurança adequados para um ambiente de produção.

Entre as limitações atuais estão:

- Ausência de backend e banco de dados.
- Ausência de comunicação com uma API.
- Senhas armazenadas localmente no navegador, sem hash criptográfico.
- Ausência de autenticação segura no servidor e de autorização baseada em servidor.
- Ausência de sincronização e recuperação remota de dados.
- Dependência do armazenamento e do navegador do próprio dispositivo.

**Não utilize senhas reais, reutilizadas ou informações pessoais sensíveis neste protótipo.**

Para uma futura evolução para produção, recomenda-se implementar uma API e um banco de dados, autenticação e autorização no servidor, armazenamento seguro de senhas com hash apropriado, validação de dados no backend, proteção de sessões e medidas adicionais de segurança.

---

## 9. Manutenção e evolução

Para facilitar a manutenção, recomenda-se preservar a separação de responsabilidades já adotada:

- Alterações da tela de login devem ser feitas no `index.html`; as demais páginas ficam em `html/`.
- Alterações visuais e de responsividade devem ser feitas em `css/styles.css`.
- Regras de interação e funcionalidades devem permanecer nos arquivos correspondentes de `js/`.
- Operações de persistência devem ser centralizadas em `js/storage.js`.

Ao adicionar uma nova página, verifique os caminhos relativos dos arquivos CSS e JavaScript, os links de navegação e as regras de controle de acesso.

---

## 10. Informações acadêmicas

**Projeto:** Organizaê - Plataforma de organização acadêmica  
**Área:** Experiência do Usuário (UX) e desenvolvimento front-end  
**Curso:** Análise e Desenvolvimento de Sistemas (ADS)  
**Instituição:** UNIFIP  
**Período:** 2026.2  

---

*Documentação referente à estrutura e às funcionalidades identificadas no código-fonte do projeto.*
