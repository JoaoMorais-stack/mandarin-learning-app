# Prompt 8 - Supabase Auth

## Objetivo

Conectar a primeira camada real de Supabase sem quebrar o app enquanto o ambiente local ainda nao tem chaves.

## Variaveis de ambiente

O app le:

```env
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
EXPO_PUBLIC_APP_ENV=dev
EXPO_PUBLIC_CONTENT_VERSION=0.1.0
```

`.env.example` deve ser versionado. `.env`, `.env.local` e `.env.*.local` ficam ignorados.

## Cliente Supabase

`src/services/supabase/client.ts` cria o cliente apenas quando URL e anon key existem. Quando faltam, `getSupabaseClient()` retorna `null` e `requireSupabaseClient()` dispara erro amigavel.

Essa decisao preserva:

- desenvolvimento local sem backend configurado;
- navegacao demo;
- telas publicas sem crash;
- mensagens claras para o usuario.

## Autenticacao

`src/features/auth/authService.ts` cobre:

- `signUpWithEmail`;
- `signInWithEmail`;
- `signOut`;
- `sendPasswordReset`;
- `getCurrentSession`;
- `onAuthStateChange`.

`AuthProvider` centraliza sessao, usuario, loading, erro e a flag `isConfigured`.

## Rotas

`AuthRouteGate` redireciona somente quando o Supabase esta configurado:

- visitante fora do grupo publico volta para `/(public)/welcome`;
- usuario autenticado em tela publica vai para `/(tabs)/home`.

Sem Supabase configurado, nenhuma rota e bloqueada.

## Perfil

`src/features/profile/profileService.ts` prepara:

- leitura de perfil;
- criacao inicial apos cadastro;
- atualizacao de campos basicos;
- placeholder explicito para upload de avatar.

Upload real para Supabase Storage fica para uma etapa posterior.

## Validacao esperada

Depois de aplicar o patch e instalar dependencias:

```powershell
npm.cmd run typecheck
npm.cmd run lint
npx.cmd expo config --type public
.\validar-projeto.bat
```
