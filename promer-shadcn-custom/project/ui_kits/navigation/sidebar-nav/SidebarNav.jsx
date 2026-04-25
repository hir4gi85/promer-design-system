// SidebarNav.jsx
// ---------------------------------------------------------------
// Reusable vertical sidebar nav, built from Figma "Promer nav" spec.
// - 80px wide icon-only rail, fixed left.
// - Data-driven nav items (see DEFAULT_NAV_ITEMS).
// - Pass `activeItem` (the `id` of the active item) to highlight.
// - Colors remapped to the shadcn/ui zinc scale per design-system guidance.
//
// Usage (drop-in, no modification needed):
//   <SidebarNav activeItem="home" onNavigate={(id) => navigate(id)} credits={70} />
//
// To add a new feature page in the future, append one object to
// DEFAULT_NAV_ITEMS — no component changes required.
// ---------------------------------------------------------------

const ICON_BASE = './icons/';

// --- Icon atom ---------------------------------------------------
// Renders an SVG via <img> so the raw Figma SVGs (which use
// `fill="currentColor"`) pick up the CSS `color` of their parent.
// We use a CSS mask so color actually flows through — <img> ignores
// `currentColor` in most browsers.
function NavIcon({ src, size = 20 }) {
  return (
    <span
      aria-hidden
      className="inline-block shrink-0"
      style={{
        width: size,
        height: size,
        backgroundColor: 'currentColor',
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
      }}
    />
  );
}

// --- Data-driven config -----------------------------------------
// Append here to add a new feature to the sidebar. No JSX changes needed.
// Icons store just the filename; the base path is resolved via the
// `iconBase` prop on SidebarNav (default: './icons/').
const DEFAULT_NAV_ITEM_DEFS = [
  { id: 'home',        label: 'Home',       icon: 'home.svg' },
  { id: 'static-ads',  label: 'Static ads', icon: 'static-ads.svg' },
  { id: 'video-ads',   label: 'Video ads',  icon: 'video-ads.svg' },
  { id: 'ad-library',  label: 'Ad library', icon: 'ad-library.svg' },
  { id: 'ad-spy',      label: 'Ad spy',     icon: 'ad-spy.svg' },
  { id: 'my-ads',      label: 'My ads',     icon: 'my-ads.svg' },
  { id: 'products',    label: 'Products',   icon: 'products.svg' },
  { id: 'brand-kit',   label: 'Brand kit',  icon: 'brand-kit.svg' },
];

// Resolve items with a given iconBase (default './icons/')
function resolveItems(defs, base) {
  const b = base || ICON_BASE;
  return defs.map(d => ({ ...d, icon: b + d.icon }));
}

const DEFAULT_NAV_ITEMS = resolveItems(DEFAULT_NAV_ITEM_DEFS, ICON_BASE);

// --- NavItem ----------------------------------------------------
// 60×60 tile. Default / hover / active states per Figma spec,
// remapped to zinc tokens.
function NavItem({ item, active, onClick }) {
  const base =
    'group relative flex w-[60px] h-[60px] flex-col items-center justify-center gap-1.5 rounded-xl ' +
    'transition-colors duration-150 ease-out outline-none ' +
    'focus-visible:ring-2 focus-visible:ring-zinc-400/40 focus-visible:ring-offset-0';
  const stateClasses = active
    ? 'bg-zinc-100 text-zinc-900'
    : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900';

  return (
    <button
      type="button"
      onClick={() => onClick?.(item.id)}
      aria-current={active ? 'page' : undefined}
      aria-label={item.label}
      className={`${base} ${stateClasses}`}
    >

      <NavIcon src={item.icon} size={20} />
      <span
        className={
          'text-[10px] leading-[12px] font-medium tracking-normal ' +
          (active ? 'text-zinc-900' : 'text-zinc-500 group-hover:text-zinc-900')
        }
      >
        {item.label}
      </span>
    </button>
  );
}

// --- Bottom area -------------------------------------------------
// Bell rendered as inline SVG — no path dependency, always resolves correctly.
function BellIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden
      xmlns="http://www.w3.org/2000/svg">
      <path d="M 10 2.5 C 7.239 2.5 5 4.739 5 7.5 L 5 10.417 C 5 10.856 4.826 11.277 4.515 11.588 L 3.434 12.67 C 2.871 13.232 3.269 14.196 4.064 14.196 L 15.936 14.196 C 16.731 14.196 17.129 13.232 16.566 12.67 L 15.485 11.588 C 15.174 11.277 15 10.856 15 10.417 L 15 7.5 C 15 4.739 12.761 2.5 10 2.5 Z"
        stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M 8 15.833 C 8.333 16.667 9.111 17.083 10 17.083 C 10.889 17.083 11.667 16.667 12 15.833"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  );
}

function BellButton({ count = 0, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={count ? `Notifications, ${count} unread` : 'Notifications'}
      className={
        'relative flex h-8 w-11 items-center justify-center rounded-lg ' +
        'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900 ' +
        'transition-colors duration-150'
      }
    >
      <BellIcon size={20} />
      {count > 0 && (
        <span
          className={
            'absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 ' +
            'flex items-center justify-center rounded-full ' +
            'bg-red-500 text-white text-[10px] font-semibold leading-none'
          }
        >
          {count > 99 ? '99+' : count}
        </span>
      )}
    </button>
  );
}

// Credit star — exact path exported from Figma (Star-19.svg, 14×14).
// Rendered inline instead of via <img>/mask so the orange fill is reliable
// across browsers regardless of how the SVG file is served.
function CreditStar({ size = 14, color = 'rgb(247,95,66)' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden
    >
      <path
        d="M 6.533 0.316 C 6.686 -0.105 7.314 -0.105 7.467 0.316 L 9.047 4.645 C 9.094 4.774 9.198 4.878 9.332 4.928 L 13.687 6.562 C 14.104 6.719 14.104 7.281 13.687 7.438 L 9.332 9.072 C 9.198 9.122 9.094 9.226 9.047 9.355 L 7.467 13.684 C 7.314 14.105 6.686 14.105 6.533 13.684 L 4.953 9.355 C 4.906 9.226 4.802 9.122 4.668 9.072 L 0.313 7.438 C -0.104 7.281 -0.104 6.719 0.313 6.562 L 4.668 4.928 C 4.802 4.878 4.906 4.774 4.953 4.645 L 6.533 0.316 Z"
        fill={color}
        fillRule="nonzero"
      />
    </svg>
  );
}

function CreditCounter({ credits = 0 }) {
  return (
    <div
      className="flex flex-col items-center gap-1"
      title={`${credits} credits`}
      aria-label={`${credits} credits`}
    >
      <CreditStar size={14} />
      <span className="text-[12px] leading-4 font-bold text-zinc-800 tabular-nums">
        {credits}
      </span>
    </div>
  );
}

function Avatar({ src, initials = 'U', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Account"
      className={
        'h-11 w-11 overflow-hidden bg-blue-200 ' +
        'flex items-center justify-center text-sm font-semibold text-zinc-800 ' +
        'ring-1 ring-zinc-200 hover:ring-zinc-300 transition-shadow'
      }
      style={{ borderRadius: 12 }}
    >
      {src ? (
        <img src={src} alt="" className="h-full w-full object-cover" />
      ) : (
        initials
      )}
    </button>
  );
}

// --- Main component --------------------------------------------
function SidebarNav({
  activeItem = 'home',
  items,
  iconBase,     // override the icons base path (e.g. '../../navigation/sidebar-nav/icons/')
  credits = 70,
  notificationCount = 0,
  user = null, // { avatarUrl, initials }
  onNavigate,
  onBellClick,
  onCreditsClick,
  onAvatarClick,
  brand, // optional ReactNode rendered at the top (logo)
  className = '',
}) {
  // Resolve items: if caller passes full-path items, use as-is.
  // If only iconBase is provided, remap default defs with that base.
  // If neither, use DEFAULT_NAV_ITEMS (./icons/ relative to component).
  const resolvedItems = items
    ? items
    : iconBase
      ? resolveItems(DEFAULT_NAV_ITEM_DEFS, iconBase)
      : DEFAULT_NAV_ITEMS;
  return (
    <nav
      aria-label="Primary"
      className={
        'fixed left-0 top-0 bottom-0 z-40 w-20 bg-white border-r border-zinc-200 ' +
        'flex flex-col py-2 ' +
        className
      }
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* Optional brand slot */}
      {brand && (
        <div className="flex items-center justify-center h-14 mb-1">
          {brand}
        </div>
      )}

      {/* Main nav list, vertically stacked, 2px gap per Figma. */}
      <ul className="flex-1 flex flex-col items-center gap-0.5 px-2 overflow-y-auto">
        {resolvedItems.map((item) => (
          <li key={item.id}>
            <NavItem
              item={item}
              active={item.id === activeItem}
              onClick={onNavigate}
            />
          </li>
        ))}
      </ul>

      {/* Bottom user area: bell, credits, avatar. */}
      <div className="flex flex-col items-center gap-3 pt-3 pb-2 px-2">
        <BellButton count={notificationCount} onClick={onBellClick} />
        <div
          role={onCreditsClick ? 'button' : undefined}
          tabIndex={onCreditsClick ? 0 : undefined}
          onClick={onCreditsClick}
          className={
            onCreditsClick
              ? 'cursor-pointer rounded-md px-1 py-0.5 hover:bg-zinc-100'
              : ''
          }
        >
          <CreditCounter credits={credits} />
        </div>
        <div className="h-px w-8 bg-zinc-200" aria-hidden />
        <Avatar
          src={user?.avatarUrl}
          initials={user?.initials ?? 'U'}
          onClick={onAvatarClick}
        />
      </div>
    </nav>
  );
}

// Expose to global scope so other <script type="text/babel"> files can use it.
Object.assign(window, {
  SidebarNav,
  SidebarNavDefaultItems: DEFAULT_NAV_ITEMS,
  SidebarNavDefaultItemDefs: DEFAULT_NAV_ITEM_DEFS,
  SidebarNavResolveItems: resolveItems,
  CreditStar,
});
