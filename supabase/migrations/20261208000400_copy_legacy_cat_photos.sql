begin;

-- Keep the duplicate and ordering checks consistent with media edits.
lock table public.cat_media in share row exclusive mode;

insert into public.cat_media (cat_id, url, media_type, is_primary, display_order)
select
    c.id,
    btrim(c.image_url),
    'image',
    not coalesce(gallery.has_primary or gallery.has_photo, false),
    greatest(coalesce(gallery.last_position, -1), -1) + 1
from public.cats c
cross join lateral (
    select
        bool_or(m.is_primary is true) as has_primary,
        bool_or(m.media_type is distinct from 'video' and nullif(btrim(m.url), '') is not null) as has_photo,
        max(m.display_order) as last_position
    from public.cat_media m
    where m.cat_id = c.id
) gallery
where nullif(btrim(c.image_url), '') is not null
  and not exists (
      select 1
      from public.cat_media m
      where m.cat_id = c.id
        and m.media_type is distinct from 'video'
        and btrim(m.url) = btrim(c.image_url)
  );

commit;
