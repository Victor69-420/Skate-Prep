# Skate Prep — PWA 🛹

App web instalável (PWA) de aquecimento, alongamento e fortalecimento pra skatistas. Hospedado na Vercel, "instala" direto do navegador no celular (iOS e Android), sem precisar de loja nem taxa nenhuma.

## O que é um PWA (resumo rápido)

É um site normal que também pode ser **adicionado à tela inicial** do celular. Quando aberto a partir do ícone, ele roda em tela cheia, sem barra de navegador, parecendo um app nativo — inclusive funciona offline depois da primeira visita, graças ao service worker já configurado aqui (`vite-plugin-pwa`).

## Stack

- Vite + React (puro, sem framework de servidor)
- React Router (navegação entre telas)
- Supabase (auth + banco de dados)
- vite-plugin-pwa (manifest + service worker automáticos)

## Setup local

### 1. Instalar dependências

```bash
npm install
```

### 2. Criar o projeto no Supabase

1. Acesse [supabase.com](https://supabase.com), crie conta (dá pra usar GitHub) e clique em **New Project**
2. Escolha nome, senha do banco (anote) e região — crie o projeto (leva ~1-2 min)
3. Vá em **SQL Editor → New query**, cole o conteúdo de `supabase_schema.sql` e clique em **Run**
4. Vá em **Project Settings → API** e copie a **Project URL** e a chave **anon public**

### 3. Configurar variáveis de ambiente

```bash
cp .env.example .env
```

Abra `.env` e cole suas credenciais:

```
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-anon-key-aqui
```

### 4. Rodar localmente

```bash
npm run dev
```

Abre em `http://localhost:5173`. Pra testar a instalação como PWA, é melhor já rodar na Vercel (ou usar `npm run build && npm run preview`, que serve a versão de produção com service worker ativo).

## Deploy na Vercel

### Opção A — pelo site da Vercel (sem terminal)

1. Suba esse projeto pra um repositório no GitHub (crie um repo novo, `git init`, `git add .`, `git commit`, `git push`)
2. Acesse [vercel.com](https://vercel.com), faça login com GitHub
3. Clique em **Add New → Project**, selecione o repositório
4. Em **Environment Variables**, adicione `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` com os mesmos valores do seu `.env`
5. Clique em **Deploy**

A Vercel detecta automaticamente que é um projeto Vite e configura o build (`npm run build`, pasta `dist`).

### Opção B — pelo terminal (CLI da Vercel)

```bash
npm install -g vercel
vercel login
vercel
```

Na primeira vez ele pergunta algumas coisas (nome do projeto, etc). Depois, quando pedir as env vars, adicione as duas do Supabase. Pra builds de produção depois:

```bash
vercel --prod
```

## Como "instalar" o app no celular

Depois do deploy, acesse a URL da Vercel pelo navegador do celular:

**Android (Chrome)**: vai aparecer um banner "Adicionar à tela inicial" automaticamente, ou vá no menu (⋮) → "Adicionar à tela inicial" / "Instalar app"

**iOS (Safari)**: toque no ícone de compartilhar (□ com seta pra cima) → "Adicionar à Tela de Início". **Importante**: no iPhone, só funciona pelo Safari — o botão não aparece no Chrome iOS, porque toda engine de navegador no iOS usa o motor do Safari por baixo.

Depois de adicionado, o ícone abre o app em tela cheia, sem barra de navegador.

## Estrutura de pastas

```
src/
  pages/           → todas as telas (Home, Rotina, Biblioteca, Auth, Onboarding...)
  data/
    exercicios.js  → biblioteca completa de exercícios (edite/adicione aqui)
  contexts/
    AuthContext.jsx → sessão, perfil e autenticação
  lib/
    supabase.js    → cliente Supabase
  index.css        → tema (cores, espaçamento) em variáveis CSS
public/
  icons/           → ícones do PWA (192px, 512px)
  favicon.svg
vite.config.js      → configuração do manifest PWA e cache offline
```

## Erros comuns e como resolver

**"Network request failed" ou tela de login não funciona**
→ Confira se `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` estão certas (sem espaço extra) tanto no `.env` local quanto nas Environment Variables da Vercel. Depois de mudar env vars na Vercel, é preciso fazer um novo deploy pra valer.

**Cadastro não deixa logar / fica esperando confirmação**
→ No painel do Supabase, vá em **Authentication → Providers → Email** e desative "Confirm email" (ou, se quiser manter ativado, configure o template de email em **Authentication → Email Templates**).

**App não atualiza depois que eu mudo o código e dou novo deploy**
→ O service worker cacheia agressivamente. Force um refresh completo no celular (fechar o app instalado e abrir de novo costuma bastar; em último caso, remover e readicionar à tela inicial).

**Erro de policy/RLS ao salvar treino**
→ Confira se o `supabase_schema.sql` rodou inteiro sem erro no SQL Editor (role a resposta até o final).

## Próximos passos sugeridos

- Tela de perfil/configurações pra editar stance, nível e objetivo depois do onboarding
- Botão de notificação push (Web Push) lembrando do treino — funciona em PWA também, mas exige configuração extra de VAPID keys
- Gráfico de progresso (streak, total de minutos treinados)
- Domínio próprio na Vercel (gratuito, Vercel permite conectar domínio personalizado)
