# Paw Ville — Clínica Veterinária

Projeto inicial em Next.js com identidade visual Paw Ville, painel administrativo e cadastros funcionais.

## Como executar

1. Instale o Node.js (versão 20 ou superior).
2. Abra a pasta do projeto no VS Code.
3. No terminal, execute:

```bash
npm install
npm run dev
```

4. Acesse http://localhost:3000

## Sobre o PeekBlob

O `app/page.tsx` usa o componente informado no pedido:

```tsx
import { PeekBlob } from "@/components/ui/peek-blob";
```

Coloque a implementação do seu componente em `components/ui/peek-blob.tsx` (ou mantenha o componente já existente no projeto). A tela inicial já está preparada para usá-lo como fundo animado.

## Funcionalidades incluídas

- Tela inicial de entrada com o logotipo oficial fornecido.
- Painel com indicadores de tutores, pets, consultas do dia e prontuários.
- Cadastro, edição e exclusão de tutores e animais.
- Agendamento, edição, status e exclusão de consultas.
- Registro e consulta de prontuários.
- Busca nas listas.
- Perfis demonstrativos de Administrador, Recepcionista e Veterinário.
- Persistência dos dados no `localStorage` do navegador.

## Acesso e dados

Esta é uma versão funcional de demonstração para desenvolvimento local. Os dados ficam no navegador (`localStorage`) e não são compartilhados entre computadores. A seleção de perfil serve para demonstrar permissões na interface, não é autenticação segura. Para uso real em uma clínica, será necessário implementar backend, banco de dados, login com senha, controle de permissões no servidor, backups e proteção de dados pessoais e médicos.
