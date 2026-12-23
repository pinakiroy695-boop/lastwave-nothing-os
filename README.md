# Nothing OS Edition

A monochrome system theme for LastWave Desktop. It turns the player into a
quiet black interface: a dot-matrix grid under every screen, concentric rings
for depth, geometric display type with monospace metadata, and one red accent
that only marks live things.

![Home](previews/home.png)

## What it looks like

- **Colour.** Seven greys and one red: `#050505`, `#0B0B0B`, `#151515`,
  `#252525`, `#F4F4F4`, `#858585`, `#555555`, accent `#E52B35`.
- **Backdrop.** A 22 px dot grid, two ring fields bleeding from opposite
  corners, and a cold wash at the top. Not a flat black page.
- **Type.** Geometric sans for headings and titles, monospace with wide
  tracking for labels and metadata, and a dot-matrix fill for the large
  numerals in Statistics and the player bar.
- **Accent.** Red marks the play disc, the progress fill, the active nav item,
  the small square before each section heading, and the chart bars. Nothing
  else.
- **Artwork.** Album covers keep their own colours. The theme never tints or
  greys them; it only adds a 2 px corner and a hairline.

Screens covered: title bar, sidebar, Home and hero, shelves and cards, track
rows, Library, Playlists, Search, Now Playing and lyrics, player bar, mini
player, queue / EQ / output panels, context menu, command palette, tooltips,
toasts, Settings, Statistics, the plugin store and scrollbars.

## Variants

| Variant | Look |
| --- | --- |
| **Carbon (Red)** | default; red signals on near-black |
| **Ash (Monochrome)** | same material, white signals, no red |

## How it is built

- `theme.css` — the whole design. Tokens first, then shell, chrome, content,
  panels, states, Performance Mode and reduced-motion guards, and three
  width breakpoints.
- `theme.js` — one job: a 60-icon thin-line pack, registered with `pluginId`
  and removed in the cleanup function.

The theme replaces no app region, so seeking, volume, window dragging, rail
navigation and synced lyrics stay native. Lyrics keep the app's own karaoke
highlight; the theme only changes their type.

## Install

1. Open LastWave Desktop.
2. Go to **Settings → Plugins**.
3. Choose **Install Local Plugin** and pick this folder.
4. Press **Install & Activate**.

The folder is copied on install. Edit the theme, then install again to see the
change.

## Known limits

- The theme forces the dark base (the app does this for any plugin theme), so
  there is no light mode; Ash is the pale signal option.
- The app paints its own accent tint into a few cards on Statistics and the
  queue. The theme removes most of it, and a faint warm tint remains.
- Dot-matrix numerals are decorative: they are used for large values, not for
  times smaller than 13 px.
