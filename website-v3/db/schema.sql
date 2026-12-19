-- Private store for the contact and story forms. Run once in the Neon SQL editor,
-- in a project created in the Frankfurt region. See docs/FORMS-SETUP.md.

create table submissions (
  id text primary key check (length(id) = 32),
  kind text not null check (kind in ('contact', 'contribution')),
  received_at timestamptz not null,
  status text not null default 'new' check (status in ('new', 'reviewing', 'done')),
  reviewer_note text not null default '',
  data jsonb not null
);

-- What reviewers open: one readable line per message, newest first.
create view inbox with (security_invoker = true) as
select
  left(id, 8) as reference,
  received_at,
  kind,
  status,
  data ->> 'email' as email,
  data ->> 'name' as sender,
  data ->> 'topic' as topic,
  coalesce(data ->> 'message', data ->> 'description') as message,
  data ->> 'link' as link,
  data ->> 'region' as region,
  data ->> 'subject' as fighter_or_event,
  data ->> 'when' as event_date,
  reviewer_note
from submissions
order by received_at desc;

-- The website signs in as this role. It can add a message and cannot read, change or delete one.
-- Replace the password before running, and never save the real one in this repository.
create role site_forms login password 'CHANGE-ME-before-running';
grant usage on schema public to site_forms;
grant insert on submissions to site_forms;
