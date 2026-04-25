# Sidebar Nav

Reusable 80px icon-only vertical rail for the app workspace. Built from the
Figma **Promer nav** source; colors remapped to the shadcn/ui zinc scale.

## Quick use

```jsx
import SidebarNav from './SidebarNav.jsx';

<SidebarNav
  activeItem="home"
  onNavigate={(id) => router.push(id)}
  credits={70}
  notificationCount={3}
  user={{ initials: 'A' }}
/>
```

Add a global left padding of `80px` (`pl-20` in Tailwind) to your main
content area so it clears the fixed rail.

## Adding a new feature page

The nav is **data-driven**. Open `SidebarNav.jsx` and append one object to
`DEFAULT_NAV_ITEMS` — or pass your own `items` array:

```js
const NAV_ITEMS = [
  ...SidebarNavDefaultItems,
  { id: 'analytics', label: 'Analytics', icon: './icons/analytics.svg' },
];
```

Drop the new SVG into `icons/` (20×20 viewBox, `fill="currentColor"` so
it picks up state color). No component edits needed.

## Items shipped

| id | Label | Icon source |
|---|---|---|
| `home` | Home | Figma `IconMenuIemHome/Union.svg` |
| `static-ads` | Static ads | Figma `IconMenuIemStaticAds/Icon.svg` |
| `video-ads` | Video ads | Figma `IconMenuIemVideoAds` (inline path) |
| `ad-library` | Ad library | Figma `IconMenuIemAdLibrary/Icon.svg` |
| `ad-spy` | Ad spy | Recomposed eye glyph (Figma layered arcs) |
| `my-ads` | My ads | Figma `IconMenuIemMyAds/Icon.svg` |
| `products` | Products | Figma `IconMenuIemProduct/Icon.svg` |
| `brand-kit` | Brand kit | Figma `IconMenuIemBrandKit/Vector.svg` |

Bottom area:
- **Bell** — notifications, with red count badge when `notificationCount > 0`.
- **Credit counter** — orange star (exact export from Figma `Star-19.svg`) + credits number.
- **Avatar** — `user.avatarUrl` or `user.initials` fallback, zinc-200 ring.

## States (mapped to zinc)

Figma used a cool-grey family; we map to the shadcn zinc scale.

| State | Background | Icon | Label |
|---|---|---|---|
| Default | transparent | `zinc-700` | `zinc-500` |
| Hover | `zinc-100` | `zinc-900` | `zinc-900` |
| Active | `zinc-100` | `zinc-900` | `zinc-900` |

## Geometry (from Figma)

- Rail: `width: 80px`, `bg: white`, `border-right: 1px zinc-200`
- Item tile: `60×60`, `border-radius: 12px`, icon `20px`, label Inter 500 / 10px / 12px line-height
- Item gap: `2px` vertical
- Bottom area: 12–16px gap, avatar 44×44 full round

## Icons directory

All `icons/*.svg` use `fill="currentColor"` and are rendered via CSS mask in
the component, so a single `color` cascade drives both fill and state color.
