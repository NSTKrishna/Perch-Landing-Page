# Perch-Landing-Page

Your notch has been waiting.

The download page for [Perch](https://github.com/NSTKrishna/perch.), the app that puts Claude
Code and Codex in the MacBook notch. One page: what Perch does, shown in recordings of the
app itself, and the installer.

## Run it

Needs Node 20.9 or later.

```sh
npm install
npm run dev        # http://localhost:3000
```

```sh
npm run lint
npm run build      # the page is prerendered as static HTML
npm run start
```

## Put it online

The site is a plain Next.js app and deploys to Vercel as it is. On Vercel the page finds its
own address. Anywhere else, or once the site has a domain of its own, set it:

```sh
NEXT_PUBLIC_SITE_URL=https://example.com
```

Link previews (the `og:` and `twitter:` tags) are built from that address. The picture they
show is `src/app/opengraph-image.jpg`. To draw it again, after changing the tagline for
instance:

```sh
npm run build && node scripts/make-og.mjs   # needs Google Chrome and ffmpeg
```

## Ship a new version of Perch

Everything the page says about the release lives in [`src/lib/site.ts`](src/lib/site.ts).

1. Build the installer in the app repository: `scripts/make-dmg.sh`.
2. Put the new `Perch-<version>.dmg` in `public/downloads/`. Remove the old one, or leave
   it there if direct links to it should go on working.
3. In `src/lib/site.ts`, change `version` and `href`.

The file size and the SHA-256 shown under Install are read from the DMG during the build, so
they cannot drift from the download.

To host the DMG somewhere else (a GitHub release, say), set `href` to the full URL and fill in
`remote.bytes` and `remote.sha256`, since a remote file cannot be read at build time:

```sh
stat -f %z Perch-<version>.dmg
shasum -a 256 Perch-<version>.dmg
```

## The recordings

Every moving picture on the page is a recording of Perch with a transparent background, cut
from the launch film's assets in the app repository (`videos/perch-launch`), except the call,
which comes from `videos/perch-calls`. They are made
by one script:

```sh
node scripts/make-media.mjs            # everything in public/media
node scripts/make-media.mjs hero dock  # only the named ones
```

It needs `ffmpeg` and `cwebp` on the PATH, and the app repository beside this one (or
`PERCH_APP=/path/to/NOTCHY`).

Browsers do not agree on a transparent video format, so each clip is an ordinary H.264 file
with two halves: the matte on top, the colour underneath.
[`src/components/alpha-video.tsx`](src/components/alpha-video.tsx) puts them back together
on a canvas. If a recording changes length, check the timings at the top of
[`src/components/hero-notch.tsx`](src/components/hero-notch.tsx): they say when the notch in
the hero is open.

The sky is not a photograph. `node scripts/make-sky.mjs` draws it, the same every time.

The icon files (`public/media/app-icon.webp`, and `icon.png`, `apple-icon.png` and
`favicon.ico` in `src/app/`) are the app's own icon, `Resources/Perch.png` in the app
repository, resized.

The film's captions are in `public/media/film.en.vtt`. Their wording was transcribed from the
narration track by machine, so read them through once against the film.

## Where things are

| Path | What |
| --- | --- |
| `src/app/page.tsx` | The page: the sections in order |
| `src/app/layout.tsx` | Fonts, title, description, link-preview tags |
| `src/app/globals.css` | Colours, type sizes, the notch shape, buttons, keys |
| `src/components/hero.tsx`, `hero-notch.tsx`, `snow.tsx` | The first screen: its recorded notch, which answers the pointer, and the snow over the sky |
| `src/components/notch-nav.tsx` | The notch-shaped bar that drops in after the hero |
| `src/components/recordings.tsx` | The one pause switch that everything moving by itself obeys |
| `src/components/calls.tsx`, `marquee.tsx` | Calls: the recording, and what is said on both sides in two running lines |
| `src/components/features.tsx` | The seven cards |
| `src/components/sessions.tsx`, `privacy.tsx`, `install.tsx`, `faq.tsx`, `closing.tsx`, `footer.tsx` | The rest of the page, top to bottom |
| `src/lib/site.ts` | Name, links, version, download |
| `public/media/` | Recordings, stills, the film, the sky |
| `public/downloads/` | The installer |
| `scripts/` | What makes the recordings, the sky and the link-preview picture |

Every claim on the page comes from the app's README. When the app changes, the copy to check
is in `calls.tsx`, `features.tsx`, `privacy.tsx`, `install.tsx` and `faq.tsx`.
