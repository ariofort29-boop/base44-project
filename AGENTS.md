# Omega RolePlay — project notes

Persian (fa), RTL, dark-themed GTA RolePlay community site. Next.js 15 App Router
(plain JavaScript), Tailwind CSS 3, PostgreSQL 16, `pg` driver, `lucide-react` icons.
No ORM — SQL lives in `lib/data.js` (page queries) and route handlers.

## Run it

```bash
docker compose -f docker-compose.base44.yml up -d      # db + web on http://localhost:3000
docker compose -f docker-compose.base44.yml logs -f web
```

`web` is the stock `node:22` image with the repo bind-mounted at `/app`;
`node_modules` and `.next` are named volumes. Dependencies install on container
start (`npm install`) whenever `package.json` is newer than the install stamp.

## Database

- Schema: `db/schema.sql`, starter content: `db/seed.sql`.
- **Both run only when the `db_data` volume is first created.** Editing them does
  nothing on an existing volume. To add a table on a running stack:
  apply the SQL with
  `docker compose -f docker-compose.base44.yml exec -T db psql -U omega -d omega < /tmp/change.sql`
  *and* add the same DDL to `db/schema.sql` (+ seed to `db/seed.sql`) so fresh
  environments match. `shop_items` was added this way.
- Seeded accounts: `admin` / `Admin@12345` (role `admin`) and `player` /
  `Player@12345` (role `user`). Change these before any public deployment.

## Clans, houses, wars and the city map

- A "clan" is a row in `gangs` — there is no separate clans table. Clan stats
  (rank, total power, houses, territories, wins/losses) are computed live in
  `lib/clans.js`; never store them. Power = sum of `houses.power` owned by the
  clan + sum of `gang_territories.power` of its territories.
- Tables added for these modules: `houses`, `territory_ownership`, `clan_wars`,
  `war_participants`, `war_results`, `forced_purchases`, `map_layers`,
  `map_markers` (plus `level`/`power`/`zone` on `gang_territories` and
  `tag`/`level` on `gangs`).
- Public routes: `/territories` (interactive map), `/gangs` (ranking with search,
  sort, pagination), `/gangs/[slug]`, `/wars` (`?tab=previous`), `/wars/[id]`,
  `/forced-purchases`.
- Admin routes: `/admin/houses`, `/admin/wars`, `/admin/forced-purchases`,
  `/admin/map`. New admin resources live in `lib/adminResources.js`
  (`houses`, `wars`, `warParticipants`, `warResults`, `forcedPurchases`,
  `mapLayers`, `mapMarkers`). The map image is stored in `site_settings`
  under `map_image_url` and saved through `POST /api/admin/map-settings`.
- Map coordinates (`gang_territories.x/y`, `map_markers.x/y`) are percentages
  (0–100). House markers are placed inside their parent territory in
  `components/CityMap.jsx`; houses have no coordinates of their own.
- The neon lighting system (animated ambient background, `neon-live` border
  rings, `reveal` scroll entrance, map/territory pulses) lives at the end of
  `app/globals.css` and respects `prefers-reduced-motion`.

## Auth and permissions

- Passwords: `scrypt` with a per-user salt (`lib/auth.js`), stored as
  `scrypt$<salt>$<key>`.
- Sessions: random 32-byte id in the `sessions` table, httpOnly cookie
  `omega_session`, 30 days.
- Guards: `requireUser()` (401) and `requireAdmin()` (403) — `role` is `user`,
  `staff` or `admin`. `/admin` is guarded in `app/admin/layout.js` and every
  `/api/admin/*` handler re-checks on the server.
- Password recovery has no mail provider: `POST /api/auth/forgot` opens a
  `password-reset` support ticket for the staff instead of sending an email.

## Admin API

`GET/POST /api/admin/{resource}`, `PATCH/DELETE /api/admin/{resource}/{id}`.
The writable columns for each resource are whitelisted in
`lib/adminResources.js` — nothing outside that map can be written.
Empty optional inputs are **skipped** on insert/update so the column keeps its
DB default (otherwise NOT NULL columns reject the row). PostgreSQL constraint
violations are mapped to 400 with a Persian message in `lib/api.js`.

## Server status widget

`GET /api/server-status` reads the latest `server_status` row. If `api_url` is
set it fetches that URL (3.5 s timeout, accepts `players`/`playersOnline`/
`players_online`/`online`/`clients`) and reports live numbers; otherwise it
returns `connected: false` and the UI says the API is not configured. It never
invents a player count. Set the URL in **Admin → وضعیت سرور**.

## Styling conventions

- Tokens live in `tailwind.config.js` + `app/globals.css`: `ink`, `panel`,
  `cyan1`, `cyan2`, `muted`, `purple1`, `blue1`, `red1`, `orange1`, `yellow1`,
  and the `.glass`, `.btn*`, `.field`, `.kicker`, `.table` component classes.
- Extra opacity steps (`/6`, `/8`, `/12`, `/15`, `/35`, `/45`, `/85`) are declared
  under `theme.extend.opacity`; without them Tailwind silently drops the class and
  borders fall back to the default colour.
- The appearance toggle sets `data-theme="soft"` on `<html>`; overrides are at the
  bottom of `globals.css`.
- Images are generated assets in `public/images/` (plain `<img>`, not `next/image`).

## Cinematic hero (scroll-scrubbed chase)

`components/CinematicHero.jsx` + the `.oh-cine*` block at the end of
`app/globals.css`. The uploaded night-chase clip is exported as full-frame
(opaque) WebP stills in `public/hero/chase/{desktop,mobile}/` — 36 desktop
frames at 1152px wide (~1.2 MB) and 30 mobile frames cropped to a 446×720
portrait window (~480 KB). The hero pins with `position: sticky` inside a tall
`.oh-cine` section (220vh desktop, 190vh mobile); scroll progress picks a frame
index, which is drawn to a `<canvas>` with a `cover` fit that fills the whole
stage. No `<video>` element, so there is no autoplay and scrubbing is exact in
both directions. There is no chroma key and no decorative sky/city/glow layers
behind the canvas — the footage is the background.

To regenerate the frames (source clip at `/tmp/hero.mp4`), note the `delogo`
box removes the clip's bottom-right watermark; the mobile crop drops it too:

```bash
docker run --rm -v /tmp:/w --entrypoint ffmpeg linuxserver/ffmpeg -i /w/hero.mp4 \
  -vf "delogo=x=1024:y=604:w=248:h=100,scale=1152:-2:flags=lanczos,fps=7.2" \
  -c:v libwebp -q:v 45 -pix_fmt yuv420p -y /w/desk_%03d.webp
docker run --rm -v /tmp:/w --entrypoint ffmpeg linuxserver/ffmpeg -i /w/hero.mp4 \
  -vf "crop=446:720:416:0,fps=6" \
  -c:v libwebp -q:v 52 -pix_fmt yuv420p -y /w/mob_%03d.webp
```

Keep the frame count and the `FRAME_SETS` constants in the component in sync.

## Preview / sandbox

`next.config.mjs` appends `3000-<BASE44_PUBLIC_HOST_SUFFIX>` to
`allowedDevOrigins` only when `BASE44_PREVIEW_MODE === '1'`, so Next's dev assets
and HMR accept the preview origin. With the flag unset the list is empty and
behaviour is unchanged. Never hardcode resolved host values.

## Checks

```bash
for p in / /departments /recruitment /gangs /territories /players /gallery /shop /rules /support /news /join; do
  printf '%-14s %s\n' "$p" "$(curl -s -o /dev/null -w '%{http_code}' http://localhost:3000$p)"; done
docker compose -f docker-compose.base44.yml logs --tail=60 web | grep -iE '⨯|error'
```

There is no test suite yet; verification is route + flow based (see the session
report). Sign-in, membership application, ticket creation, and admin
create/delete were exercised in the browser preview.
