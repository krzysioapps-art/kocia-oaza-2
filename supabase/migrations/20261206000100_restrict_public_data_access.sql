begin;

-- Replace the permissive policies on the five tables audited in this project.
do $$
declare
    existing_policy record;
begin
    for existing_policy in
        select tablename, policyname
        from pg_catalog.pg_policies
        where schemaname = 'public'
          and tablename in ('adoption_forms', 'cats', 'cat_media', 'fundraisers', 'posts')
    loop
        execute format('drop policy %I on public.%I',
                       existing_policy.policyname, existing_policy.tablename);
    end loop;
end;
$$;

alter table public.adoption_forms enable row level security;
alter table public.cats enable row level security;
alter table public.cat_media enable row level security;
alter table public.fundraisers enable row level security;
alter table public.posts enable row level security;

revoke all privileges on table public.adoption_forms, public.cats, public.cat_media,
    public.fundraisers, public.posts from public, anon, authenticated;

grant select on table public.cats, public.cat_media, public.fundraisers, public.posts
    to anon, authenticated;
grant insert, update, delete on table public.cats, public.cat_media,
    public.fundraisers, public.posts to authenticated;

grant select on table public.adoption_forms to authenticated;
grant insert (cat_id, data, form_type, status) on public.adoption_forms
    to anon, authenticated;

create policy "Visitors can submit new adoption forms"
on public.adoption_forms for insert to anon, authenticated
with check (status = 'new');

create policy "Panel administrators can read adoption forms"
on public.adoption_forms for select to authenticated
using ((select auth.jwt() -> 'app_metadata') @> '{"kocia_oaza_admin":true}'::jsonb);

create policy "Visitors can read cats"
on public.cats for select to anon, authenticated using (true);

create policy "Visitors can read cat media"
on public.cat_media for select to anon, authenticated using (true);

create policy "Visitors can read fundraisers"
on public.fundraisers for select to anon, authenticated using (true);

create policy "Visitors can read published posts"
on public.posts for select to anon, authenticated using (is_published is true);

-- Grants above control which operations this policy can authorize.
do $$
declare
    table_name text;
begin
    foreach table_name in array array['cats', 'cat_media', 'fundraisers', 'posts']
    loop
        execute format(
            'create policy "Panel administrators can manage records" on public.%I
             for all to authenticated
             using ((select auth.jwt() -> ''app_metadata'') @> %L::jsonb)
             with check ((select auth.jwt() -> ''app_metadata'') @> %L::jsonb)',
            table_name, '{"kocia_oaza_admin":true}', '{"kocia_oaza_admin":true}'
        );
    end loop;
end;
$$;

commit;
