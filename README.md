This is a [Next.js](https://nextjs.org) project.

## Local setup

Install dependencies:

```bash
npm ci
```

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in
`.env.local` using the project URL and publishable (or legacy anon) key from
**Supabase Dashboard → Project Settings → API**. Do not use a `service_role` key in this app. Keep `.env.local` local
and untracked. Restart the dev server after changing environment variables.

## Administrator setup

Create an email/password user in Supabase Authentication and verify the user's
email. In the Supabase SQL Editor, replace `USER_UID` with that user's ID and run:

```sql
update auth.users
set raw_app_meta_data =
    coalesce(raw_app_meta_data, '{}'::jsonb) || '{"kocia_oaza_admin": true}'::jsonb
where id = 'USER_UID'::uuid
returning id, raw_app_meta_data -> 'kocia_oaza_admin' as panel_admin;
```

Sign in at `/panel-login` with that account. The old panel password and
session-secret environment variables are no longer used.

Deploy the updated application and verify the new sign-in before applying
[the RLS migration](supabase/migrations/20261206000100_restrict_public_data_access.sql)
to the same database. The migration replaces policies on `adoption_forms`,
`cats`, `cat_media`, `fundraisers`, and `posts`. The updated public form
inserts a submission without requesting it back. After applying the migration,
verify a public form submission, the administrator's ability to view it, and
that an anonymous client cannot read it.

Set `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and
`CLOUDINARY_API_SECRET` to enable media uploads and deletion from the panel.

### Deferred Cloudinary follow-up

Verify that production media uploads use the authenticated `/api/upload/cats`
endpoint. Configure the Cloudinary credentials if needed, then test uploading
and deleting a test asset. Disable `kocia_oaza_unsigned` once the authenticated
flow works and any other consumers of that preset have been checked.

## Public page layout

The [How we help page](app/(public)/jak-pomagamy/page.tsx) and
[About page](app/(public)/o-nas/page.tsx) show how to compose a public page.

```tsx
<PageIntro
  title="Page title"
  description="Introduce the page in one sentence."
  action={{ href: "/koty", label: "Zobacz koty" }}
/>

<Section className="guide-section" variant="alt">
  <Section.Header>
    <h2 className="type-section">Section title</h2>
    <p className="type-body">Section description.</p>
  </Section.Header>
  <Section.Content>
    <InfoCards items={items} />
  </Section.Content>
</Section>
```

- Use `PageIntro` for the single page title and primary action. `Section`
  supplies the standard `Container`. Use `Container width="narrow"` for
  focused layouts such as forms.
- Use `type-title`, `type-section`, `type-card`, `type-body`, and
  `type-caption` for text roles. Caveat is used for introductory headings,
  and Quicksand is used for functional headings and body text.
- Reuse `ProcessSteps` for ordered steps, `InfoCards` for information or
  action cards, and `Button size="large"` for primary actions.
- Use the color, spacing, radius, and control-size variables in
  [root.css](app/root.css). Import shared styles with their components from
  `app/style/ui`. Use page CSS for layouts specific to that route, such as a
  photo grid or a contact list. Scope route selectors with a page-specific
  class so they do not spill into other routes.
- Check the page and its main action at narrow phone, tablet, and desktop
  widths before reusing a new layout.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
