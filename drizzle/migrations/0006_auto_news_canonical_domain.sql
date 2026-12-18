-- Update installed jobs in place so their cadence, IDs and active flags survive.
DO $migration$
DECLARE
  job record;
  target_command constant text := $command$
    SELECT net.http_get(
      url := 'https://provatbangla.com/api/public/cron-sync?limit=1&source=' || s.id
             || '&token=' || (SELECT value FROM public.site_settings WHERE key = 'auto_cron_token'),
      timeout_milliseconds := 300000
    )
    FROM public.auto_sources s
    WHERE s.enabled = true
      AND NOT EXISTS (
        SELECT 1 FROM public.site_settings WHERE key = 'auto_enabled' AND value = 'false'
      );
  $command$;
BEGIN
  FOR job IN
    SELECT jobid, command
    FROM cron.job
    WHERE jobname ~ '^auto-news-daily-10am-[1-5]$'
      AND command LIKE '%/api/public/cron-sync?%'
  LOOP
    IF job.command IS DISTINCT FROM target_command THEN
      PERFORM cron.alter_job(job.jobid, command := target_command);
    END IF;
  END LOOP;
END $migration$;
