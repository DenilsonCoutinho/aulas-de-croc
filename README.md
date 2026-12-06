# Aulas de Crochê

281 aulas de crochê organizadas em 10 módulos, com vídeos do YouTube incorporados (2 opções por aula),
login pela compra na Kiwify, progresso e etiquetas salvos por aluna.

## Como funciona
- **Aulas**: ficam em `src/content/aulas.ts`. O `id` de cada aula é fixo (liga o progresso no banco).
- **Login**: Better Auth, só e-mail e senha. A conta nasce no webhook da Kiwify (`/api/kiwify`),
  com senha gerada e enviada por e-mail. Reembolso ou chargeback bloqueiam o acesso.
- **Banco**: Postgres (Neon) com `pg`. As migrações são os arquivos de `sql/` e rodam sozinhas no build.

## Rodar localmente
```bash
cp .env.example .env   # preencha DATABASE_URL e BETTER_AUTH_SECRET
npm install
npm run db:migrar
npm run dev
npm run webhook:teste -- aprovada maria@teste.com "Maria"   # cria uma aluna de teste
```
Sem SMTP configurado, o e-mail com a senha aparece no terminal.

## Suporte
Reenviar acesso (gera senha nova):
```bash
curl -X POST https://aulasdecroche.vercel.app/api/admin/reenviar-acesso \
  -H "Authorization: Bearer $ADMIN_TOKEN" -H "Content-Type: application/json" \
  -d '{"email":"cliente@email.com"}'
```
