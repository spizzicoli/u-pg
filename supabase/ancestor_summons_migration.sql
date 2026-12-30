alter table characters
  add column if not exists ancestor_summons jsonb;
