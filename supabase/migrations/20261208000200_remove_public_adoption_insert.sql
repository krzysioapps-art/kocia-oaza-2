begin;

drop policy if exists "Visitors can submit new adoption forms" on public.adoption_forms;

revoke insert on table public.adoption_forms from public, anon, authenticated;
revoke insert (cat_id, data, form_type, status) on public.adoption_forms
    from public, anon, authenticated;

commit;
