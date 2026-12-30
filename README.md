# Portal SERNIC — Protótipo de Proposta

Portal institucional do **Serviço Nacional de Investigação Criminal (SERNIC)** de Moçambique construído em **TypeScript (React + Vite)** com base de dados **PostgreSQL (Supabase)** e estrutura orgânica baseada na **Lei n.º 5/2025, de 13 de Junho** (*Boletim da República*, I Série — N.º 112).

> **Aviso:** Este projecto é um protótipo de proposta e não representa o site oficial do SERNIC.

## Funcionalidades

- **Cabeçalho institucional** com logótipo ampliado, menu horizontal completo (9 secções), alternador de idioma (**PT / ING**), **Modo Escuro / Claro** e controlo de som (Web Audio).
- **Banner institucional frontal** inspirado no layout institucional moçambicano (cartão azul com brasão transparente + fotografia frontal da sede + ondas vectoriais).
- **Painel tecnológico translúcido** (inspirado em *Detroit: Become Human*) com rotação automática das mensagens a cada 7 segundos e palco animado com as 9 figuras forenses originais.
- **Constelação orbital das 8 Unidades Centrais** (Art. 21.º, n.º 2 da Lei n.º 5/2025) com painel interactivo detalhando a composição e funções legais de todas as Direcções Nacionais (incluindo as 4 técnicas e as 4 de apoio/controlo), 5 Unidades Especializadas, 6 Departamentos Centrais Autónomos, Gabinete da INTERPOL, Inspecção Nacional, Repartições e Instituto de Formação.
- **Investigação interactiva** ("Siga as pistas") com lanterna sobre a cena e 6 marcadores provenientes da base de dados.
- **Procurados** com pesquisa e filtro por província (11 províncias).
- **Denúncia e Contactos** ligados a RPCs validadas no PostgreSQL com geração segura de código de protocolo (`DEN-YYYY-XXXXXX` / `MSG-YYYY-XXXXXX`) e **Row-Level Security (RLS)** estrito.
- **Legislação** com a **Lei n.º 5/2025, de 13 de Junho** na base de dados e índice oficial expansível dos 9 Capítulos (Arts. 1.º – 80.º).
- **Rodapé institucional** em 4 colunas com links oficiais (PGR, Portal do Governo, SENAMI, ePBI), galeria SERNIC e contacto rápido.

## Stack Tecnológica

- **Frontend:** React 19, TypeScript, Vite 6
- **Base de dados:** PostgreSQL (Supabase) com migrations SQL e RLS
- **Deploy:** Vercel

## Variáveis de Ambiente

Copie `.env.example` para `.env.local` e preencha:

```env
VITE_SUPABASE_URL=https://SEU-PROJECTO.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_SUA_CHAVE_PUBLICA
```

## Desenvolvimento Local

```bash
npm install
npm run dev
```

## Build de Produção

```bash
npm run typecheck
npm run build
```

## Migrations SQL

Os ficheiros SQL aplicados no Supabase encontram-se em `supabase/migrations/`:

1. `0001_sernic_initial_schema.sql` — Tabelas, índices, triggers, RLS e funções RPC (`criar_denuncia`, `enviar_mensagem_contacto`).
2. `0002_sernic_seed_data.sql` — Dados iniciais (11 províncias, direcções, procurados de exemplo, pistas, notícias e legislação).
3. `0003_add_lei_5_2025.sql` — Registo oficial da Lei n.º 5/2025, de 13 de Junho.
