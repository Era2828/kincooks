-- ============================================================================
-- KINCOOKS  |  RENEWAL REMINDERS
-- Runs the pro-remind function once a day, at 14:10 UTC. It emails yearly members about 30 days before they renew.
-- Run this once, after setup.sql. Put your own project’s address in place of YOUR-PROJECT.
-- ============================================================================
create extension if not exists pg_net;
create extension if not exists pg_cron;
select cron.schedule('kincooks-renewal-reminders', '10 14 * * *',
  $$ select net.http_post(url := 'https://YOUR-PROJECT.supabase.co/functions/v1/pro-remind', body := '{}'::jsonb, timeout_milliseconds := 60000) $$);
