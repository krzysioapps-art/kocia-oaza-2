begin;

alter policy "Visitors can read cats"
    on public.cats
    using (deleted_at is null);

alter policy "Visitors can read cat media"
    on public.cat_media
    using (
        exists (
            select 1
            from public.cats
            where cats.id = cat_media.cat_id
              and cats.deleted_at is null
        )
    );

commit;
