# Sereno

PWA (app instalável, sem lojas) de autoconhecimento emocional para o nicho de **ansiedade**. É a **isca digital gratuita** de um funil: captura o lead (nome + WhatsApp, com consentimento LGPD) no onboarding, cria hábito diário de check-in de humor e alimenta o **ZapMan**, que conduz a venda do bundle "App Premium + Comunidade VIP".

> Spec de design: [`../docs/superpowers/specs/2026-06-28-app-ansiedade-pwa-design.md`](../docs/superpowers/specs/2026-06-28-app-ansiedade-pwa-design.md)
> Plano (Fase 1): [`../docs/superpowers/plans/2026-06-28-app-sereno-mvp-fase1-fundacao-onboarding.md`](../docs/superpowers/plans/2026-06-28-app-sereno-mvp-fase1-fundacao-onboarding.md)

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Serwist (PWA / service worker, via Webpack) · Supabase (Postgres + Auth anônima) · Vitest (unit) · Playwright (E2E).

## Status (Fase 1)

Implementado: fundação do projeto, tokens de design (paleta calma + modo noturno), schema Supabase, validação, captura de lead + evento `lead.novo`, PWA instalável, fluxo de onboarding completo (welcome → consentimento → captura → instalação → notificação).

**Modo atual — armazenamento no navegador:** enquanto o Supabase não está conectado, o onboarding guarda o lead e a fila de eventos no `localStorage` (`lib/local-store.ts`) e roda ponta a ponta sem backend. Quando houver credenciais reais (`isSupabaseConfigured()` verdadeiro), o mesmo fluxo passa a gravar também no Supabase, sem mudança de código.

Próximas fases: check-in de humor + gráfico, notificações push agendadas, gamificação acolhedora, e o sync da fila local → Supabase.

## Setup

```bash
npm install
cp .env.local.example .env.local   # preencha com as credenciais reais do Supabase do ZapMan
```

`.env.local` precisa de:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

### Passos no painel do Supabase (uma vez)

1. **Aplicar o schema:** rode `supabase/migrations/0001_sereno_schema.sql` no SQL Editor (cria as tabelas `sereno_*` com RLS e a tabela de eventos consumida pelo ZapMan).
2. **Habilitar login anônimo:** Authentication → Providers → ative **Anonymous sign-ins** (necessário para o onboarding criar o usuário e gravar o lead).

## Rodar

```bash
npm run dev        # http://localhost:3000 (redireciona para /onboarding na 1ª visita)
npm run build      # build de produção (Webpack, gera o service worker)
```

> O build usa `--webpack` porque o plugin PWA (Serwist) engancha no Webpack; o Next.js 16 usa Turbopack por padrão, que não roda o plugin.

## Testes

```bash
npm test           # unit (Vitest): validação, captura de lead, detecção de dispositivo
npm run e2e        # E2E (Playwright): fluxo de onboarding — roda em modo local (sem Supabase)
```

Para rodar o E2E pela primeira vez: `npx playwright install chromium`.
