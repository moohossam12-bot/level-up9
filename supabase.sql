-- LevelUp: safe first-step SQL
-- IMPORTANT: Run the inspection query first. This file intentionally does NOT
-- alter or drop your existing challenges or user_progress tables.

-- 1) Inspect the columns you already have:
select table_name, column_name, data_type, is_nullable
from information_schema.columns
where table_schema = 'public'
  and table_name in ('challenges', 'user_progress')
order by table_name, ordinal_position;

-- 2) Inspect current RLS policies on these tables:
select schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'public'
  and tablename in ('challenges', 'user_progress')
order by tablename, policyname;

-- Stop here and review the results before adding policies to existing tables.
-- Existing schemas differ from project to project; blindly applying policies
-- can break your current site or expose user data.
--
-- Next phase, after we confirm the columns:
-- * add a profile table if needed
-- * create a secure completion function (RPC) to prevent duplicate XP awards
-- * apply least-privilege Row Level Security policies
-- * add notes, focus sessions, shop inventory and subscription records
--
-- Never put a Supabase service_role key in config.js or frontend code.
