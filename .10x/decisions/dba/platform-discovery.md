# [DISCOVERED] Persistence

Supabase Postgres is reached server-side through `pg`; Better Auth tables and `parent_messages` are defined in `supabase/migrations/001_auth_and_inbox.sql`. `learner_progress` is present as an optional table, but the initial source scan did not find active persistence code for it. Most learner state is localStorage. No schema change is justified without an approved cloud-progress or entitlement feature.
