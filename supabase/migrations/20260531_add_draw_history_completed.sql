alter table public.draw_history
add column if not exists completed boolean not null default false;
