begin;

create index if not exists adoption_forms_created_at_idx
    on public.adoption_forms (created_at);

create function public.submit_adoption_form(
    p_cat_id uuid,
    p_data jsonb,
    p_form_type text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_cat_name public.cats.name%type;
    v_cat_status public.cats.status%type;
    v_form_type public.adoption_forms.form_type%type;
    v_email text := lower(btrim(p_data ->> 'email'));
    v_window_start timestamptz;
    v_recent_total bigint;
    v_recent_for_email bigint;
begin
    if p_form_type is null or p_form_type not in ('adoption', 'temporary')
        or v_email is null or v_email = '' then
        raise exception 'Invalid adoption form' using errcode = '22023';
    end if;

    -- Serialize quota checks and inserts across application instances.
    perform pg_advisory_xact_lock(59321, 1);
    v_window_start := clock_timestamp() - interval '1 hour';

    select count(*), count(*) filter (where lower(btrim(data ->> 'email')) = v_email)
    into v_recent_total, v_recent_for_email
    from public.adoption_forms
    where created_at > v_window_start;

    if v_recent_total >= 60 or v_recent_for_email >= 3 then
        return jsonb_build_object('status', 'rate_limited');
    end if;

    if p_cat_id is not null then
        select name, status into v_cat_name, v_cat_status
        from public.cats
        where id = p_cat_id and deleted_at is null
        for share;

        if not found then
            return jsonb_build_object('status', 'cat_not_found');
        end if;

        if v_cat_status is distinct from 'available' then
            return jsonb_build_object('status', 'cat_unavailable');
        end if;
    end if;

    v_form_type := p_form_type;
    insert into public.adoption_forms (cat_id, data, form_type, status)
    values (p_cat_id, p_data, v_form_type, 'new');

    return jsonb_build_object('status', 'saved', 'cat_name', v_cat_name);
end;
$$;

revoke all on function public.submit_adoption_form(uuid, jsonb, text)
    from public, anon, authenticated;
grant execute on function public.submit_adoption_form(uuid, jsonb, text)
    to service_role;

commit;
