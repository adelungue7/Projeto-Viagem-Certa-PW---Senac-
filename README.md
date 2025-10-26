# Viagem Certa — Protótipo Inicial 

Este repositório contém um protótipo inicial do projeto "Viagem Certa" com foco em uma implementação simples e didática para estudos.

O que foi implementado (~25% do projeto):
- Estrutura básica de pastas: `css/`, `js/`, `pages/`, `assets/`.
- Tela de login com formulário e validação simples.
- Tela de cadastro (registro) com validação básica e persistência de usuários em `localStorage`.
- Lista de carros (`pages/cars.html`) com espaço para imagens, nomes, descrições e botão de reservar.
- Integração com uma API mock (`js/api.js`) que simula autenticação, registro e fornece dados de carros.
- Página de perfil que lê o usuário salvo no `localStorage`.

Como testar localmente (modo estático):

No PowerShell:

```powershell
cd C:\Users\Usuario\Downloads\projetoweb
python -m http.server 8000

# Abra no navegador:
# http://localhost:8000/
```

Credenciais de teste (demo):
- email: aluno@exemplo.com
- senha: senha123

Novas páginas adicionadas:
- `pages/register.html` — formulário de cadastro.
- `pages/cars.html` — listagem de carros (cards responsivos).

Observação:
- Todo o backend é simulado no front-end usando `localStorage` e funções em `js/api.js`. Isso permite estudar fluxos CRUD sem servidor.

Notas:
- A integração com API é um mock em `js/api.js` (cliente-side). Em produção deve haver um backend real e HTTPS.
- A autenticação atual salva o usuário em `localStorage` apenas para prototipagem.
