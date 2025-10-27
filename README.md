# 🐺 Wolf Barbearia - Sistema de Gestão e Agendamento

Sistema completo de gestão e agendamento online para barbearias, desenvolvido com React, TypeScript e Tailwind CSS.

## ✨ Funcionalidades

### 🌐 Site Principal
- **Hero Section** com animações e efeitos visuais profissionais
- **Serviços** com preços e descrições detalhadas
- **Equipe** com fotos e apresentação dos barbeiros
- **Galeria** com carrossel de trabalhos realizados
- **Horários de Funcionamento** com status em tempo real
- **Sistema de Agendamento** integrado com WhatsApp
  - Seleção de data e horário
  - Escolha de forma de pagamento
  - Validação de dados
  - Envio automático via WhatsApp
- **Contato** com informações e links para redes sociais
- **Tema Claro/Escuro** com persistência

### 👨‍💼 Painel Administrativo (`/admin`)
- **Login Protegido** com autenticação
- **Dashboard** com métricas e gráficos
- **Gestão de Fila** (Drag & Drop)
- **Gestão de Clientes** com agendamentos recorrentes
- **Gestão de Serviços, Agendamentos e Barbeiros**
- **Configurações** (Firebase, Pagamentos, Segurança)

## 🚀 Tecnologias

- React 18 + TypeScript + Vite
- Tailwind CSS + Shadcn/ui
- React Router + React Query
- Chart.js + Zod + Date-fns

## 📦 Instalação

```bash
# Clone o repositório
git clone <YOUR_GIT_URL>

# Entre na pasta
cd <YOUR_PROJECT_NAME>

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

## 🔐 Acesso Admin

- **URL:** `/admin`
- **Senha padrão:** `admin123`

⚠️ **Altere a senha em** `/admin/settings` após o primeiro acesso!

## 🌐 Deploy na Hostinger

Consulte o arquivo [DEPLOY.md](./DEPLOY.md) para instruções completas de deploy.

**Resumo:**
1. `npm run build`
2. Upload do conteúdo de `dist/` para `public_html/`
3. Certifique-se de que `.htaccess` está incluído

## 📝 Estrutura do Projeto

```
wolf-barbearia/
├── src/
│   ├── components/         # Componentes React
│   │   ├── admin/          # Painel administrativo
│   │   ├── ui/             # Componentes UI base
│   │   └── wolf/           # Componentes do site
│   ├── pages/              # Páginas da aplicação
│   ├── lib/                # Utilitários
│   └── index.css           # Design system
├── public/                 # Assets estáticos
└── DEPLOY.md              # Guia de deploy
```

## 🎨 Design System

Cores semânticas, gradientes personalizados, animações suaves e tema claro/escuro completo.
Todos os tokens estão definidos em `src/index.css`.

## 📊 SEO e Performance

✅ Meta tags completas
✅ Open Graph e Twitter Cards
✅ Responsivo (mobile-first)
✅ Lazy loading e compressão Gzip
✅ Cache otimizado
✅ Acessibilidade WCAG 2.1

## 📞 Contato

- **Telefone/WhatsApp:** (63) 99198-8437
- **Endereço:** R. Santa Catarina, 1295 - ABV II, Tocantinópolis - TO
- **Instagram:** @wolfbarbearia

---

## Como editar este projeto

**Use Lovable:**
Visite [Lovable Project](https://lovable.dev/projects/88b6856f-c903-4b05-a15c-3a45e1ecf1ca)

**Use sua IDE preferida:**
Clone o repo, faça mudanças e dê push. As mudanças aparecerão no Lovable automaticamente.

**Deploy:**
Abra [Lovable](https://lovable.dev/projects/88b6856f-c903-4b05-a15c-3a45e1ecf1ca) e clique em Share → Publish.

**Domínio customizado:**
Navegue para Project > Settings > Domains e clique em Connect Domain.
[Documentação](https://docs.lovable.dev/features/custom-domain)

---

Desenvolvido com ❤️ para a Wolf Barbearia
