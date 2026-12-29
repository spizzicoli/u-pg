alter table characters
  add column if not exists mp integer not null default 0,
  add column if not exists mo integer not null default 0,
  add column if not exists ma integer not null default 0;
