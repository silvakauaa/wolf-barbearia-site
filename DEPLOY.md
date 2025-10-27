# 🚀 Guia de Deploy - Wolf Barbearia

## Deploy na Hostinger

### Pré-requisitos
- Conta na Hostinger com hospedagem habilitada
- Acesso FTP ou File Manager
- Node.js instalado localmente (para build)

### Passos para Deploy

#### 1. Build do Projeto
Primeiro, faça o build do projeto localmente:

```bash
npm run build
```

Isso criará uma pasta `dist/` com todos os arquivos otimizados.

#### 2. Upload dos Arquivos

**Via File Manager da Hostinger:**
1. Acesse o painel da Hostinger
2. Vá em "File Manager"
3. Navegue até a pasta `public_html/`
4. Faça upload de TODO o conteúdo da pasta `dist/`
5. Certifique-se de que o arquivo `.htaccess` foi incluído

**Via FTP:**
1. Configure seu cliente FTP (FileZilla, etc.)
2. Conecte ao servidor FTP da Hostinger
3. Navegue até `public_html/`
4. Faça upload de todo o conteúdo da pasta `dist/`

#### 3. Configuração do .htaccess

O arquivo `.htaccess` já está incluído em `public/.htaccess` e será copiado automaticamente no build. Ele garante:
- Redirecionamento correto de rotas (SPA)
- Compressão Gzip
- Cache de arquivos estáticos
- Headers de segurança

**Conteúdo do .htaccess (já incluído no projeto):**
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>

# Enable Gzip compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>

# Browser Caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/pdf "access plus 1 month"
  ExpiresByType text/javascript "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType application/x-shockwave-flash "access plus 1 month"
  ExpiresByType image/x-icon "access plus 1 year"
  ExpiresDefault "access plus 2 days"
</IfModule>

# Security Headers
<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "SAMEORIGIN"
  Header set X-XSS-Protection "1; mode=block"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
```

#### 4. Verificação Pós-Deploy

Após o upload, verifique:
- ✅ Site carrega na URL principal
- ✅ Todas as rotas funcionam (/admin, /admin/services, etc.)
- ✅ Imagens carregam corretamente
- ✅ Tema escuro/claro funciona
- ✅ Formulário de agendamento funciona
- ✅ Links externos (WhatsApp, Instagram) funcionam

#### 5. Domínio Personalizado

Para conectar seu domínio:
1. No painel da Hostinger, vá em "Domínios"
2. Aponte seu domínio para a hospedagem
3. Aguarde propagação DNS (até 48h)
4. Atualize a URL canônica no `index.html` se necessário

### Configurações Importantes

#### Senha Admin Padrão
- **Usuário:** admin
- **Senha:** admin123
- ⚠️ **IMPORTANTE:** Altere a senha em /admin/settings após o primeiro acesso!

#### Integração Firebase (Opcional)
Se você configurou Firebase:
1. Acesse `/admin/settings`
2. Vá na aba "Firebase"
3. Adicione suas credenciais do Firebase
4. Clique em "Testar Conexão" e depois "Salvar"

#### WhatsApp
O número de WhatsApp configurado é: (63) 99198-8437
- Altere em `/admin/settings` → aba "Geral"

### Otimizações

O site já vem otimizado com:
- ✅ SEO completo (meta tags, Open Graph, Twitter Cards)
- ✅ Performance (Gzip, cache, lazy loading)
- ✅ Responsivo (mobile, tablet, desktop)
- ✅ Acessibilidade (ARIA labels, semantic HTML)
- ✅ Tema escuro/claro
- ✅ PWA-ready

### Troubleshooting

**Problema:** Rotas dão 404
- **Solução:** Certifique-se de que o `.htaccess` está na raiz do `public_html/`

**Problema:** Imagens não carregam
- **Solução:** Verifique se a pasta `assets/` foi enviada corretamente

**Problema:** Tema não muda
- **Solução:** Limpe o cache do navegador (Ctrl + Shift + R)

**Problema:** Admin não aceita senha
- **Solução:** Limpe o localStorage do navegador e tente novamente

### Suporte

Para mais ajuda, consulte:
- 📚 [Documentação Hostinger](https://www.hostinger.com.br/tutoriais/)
- 💬 Suporte Hostinger via chat
- 📧 Email da Wolf Barbearia

---

**Última atualização:** 2025
**Versão do Sistema:** 1.0.0
