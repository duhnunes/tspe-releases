import type { ReactNode } from 'react'
import { withBasePath, type RdxHomepageProps } from '@lexibase/rdx'

import { DOWNLOAD_PATH, SDK_PATH, TSPE_VERSION } from '../release'

// The landing page at '/' (homepage.component in rdx.config.ts): download
// first, then who TSPE is for. Every claim matches TSPE as released; the
// version comes from vercel.json through release.ts.

// false until the first public release exists: the download buttons would
// lead to a missing GitHub file. Set to true with the first release.
const DOWNLOAD_OPEN = false

/** Lucide-style outline icon. */
function Icon({ children, small = false }: { children: ReactNode; small?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={small ? 2 : 1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={small ? 'size-4 shrink-0' : 'size-6 shrink-0 text-(--rdx-highlighting)'}
    >
      {children}
    </svg>
  )
}

const ICONS = {
  download: (
    <Icon small>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="M7 10l5 5 5-5" />
      <path d="M12 15V3" />
    </Icon>
  ),
  player: (
    <Icon>
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M12 14.5V22" />
      <path d="M9.6 11.3L2.5 9" />
      <path d="M14.4 11.3L21.5 9" />
    </Icon>
  ),
  code: (
    <Icon>
      <path d="M16 18l6-6-6-6" />
      <path d="M8 6l-6 6 6 6" />
    </Icon>
  ),
  reload: (
    <Icon>
      <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
      <path d="M21 3v5h-5" />
    </Icon>
  ),
  shield: (
    <Icon>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </Icon>
  ),
  window: (
    <Icon>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18" />
      <path d="M7 6.5h.01" />
      <path d="M10 6.5h.01" />
    </Icon>
  ),
  terminal: (
    <Icon>
      <path d="M4 17l6-5-6-5" />
      <path d="M12 19h8" />
    </Icon>
  ),
  keyboard: (
    <Icon>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10" />
    </Icon>
  ),
  folder: (
    <Icon>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </Icon>
  ),
}

/** A download button, or a plain label while there is no release yet. */
function DownloadButton({
  href,
  children,
  variant,
}: {
  href: string
  children: ReactNode
  variant: 'primary' | 'accent'
}) {
  const className = `ts-button ts-button-${variant}`
  if (!DOWNLOAD_OPEN) {
    return (
      <span className={`${className} ts-button-disabled`} aria-disabled="true">
        {ICONS.download} {children}
      </span>
    )
  }
  return (
    <a href={href} className={className}>
      {ICONS.download} {children}
    </a>
  )
}

function Audience({
  icon,
  title,
  text,
  links,
}: {
  icon: ReactNode
  title: string
  text: string
  links: [label: string, href: string][]
}) {
  return (
    <article className="flex min-w-0 flex-col gap-4 rounded-xl border bg-card p-5 sm:p-6">
      <div className="flex gap-3">
        {icon}
        <div className="min-w-0">
          <h3 className="font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{text}</p>
        </div>
      </div>
      <ul className="mt-auto space-y-1.5 text-sm">
        {links.map(([label, href]) => (
          <li key={label}>
            <a href={href} className="font-medium text-(--rdx-highlighting) hover:underline">
              {label} →
            </a>
          </li>
        ))}
      </ul>
    </article>
  )
}

const FEATURES: [icon: ReactNode, title: string, text: string][] = [
  [
    ICONS.reload,
    'Reload a plugin while you drive',
    'Any plugin can be unloaded, loaded or reloaded from the game console, without restarting the game and without touching the other plugins.',
  ],
  [
    ICONS.shield,
    'A crashing plugin is turned off',
    'When a plugin crashes inside its own code, TSPE turns that plugin off and says so in the console and the log. The game keeps running.',
  ],
  [
    ICONS.window,
    "Windows in the game's own UI",
    "Plugins draw their windows with Dear ImGui, in the game's own interface, next to its console.",
  ],
  [
    ICONS.terminal,
    'Console commands',
    'Each plugin adds its own commands to the game console, typed as "<plugin> <command>", with help built in.',
  ],
  [
    ICONS.keyboard,
    'Hotkeys and input',
    'Plugins register hotkeys and take the mouse and keyboard when they need them, one owner at a time.',
  ],
  [
    ICONS.folder,
    'Data per profile',
    "Each plugin gets its own folder, and one per game profile, outside the game's files.",
  ],
]

const STEPS: [title: string, text: ReactNode][] = [
  [
    'Open the game folder',
    <>
      The game&apos;s <code>bin\win_x64</code> folder. In Steam: right-click the game, then Manage, Browse local
      files.
    </>,
  ],
  [
    'Extract TSPE there',
    <>
      You get <code>winmm.dll</code>, <code>tspe.dll</code> and a <code>tspe</code> folder. Another{' '}
      <code>winmm.dll</code> already there? Read the guide first.
    </>,
  ],
  [
    'Add your plugins',
    <>
      Each TSPE plugin gets a folder of its own in <code>bin\win_x64\tspe\</code>. Start the game: <code>tspe list</code> in the console
      shows what loaded.
    </>,
  ],
]

export default function Home({ basePath, docsHref }: RdxHomepageProps) {
  const link = (path: string) => withBasePath(path, basePath)
  const DOCS = link(docsHref)
  const INSTALL = link('/docs/players/installation')
  return (
    // relative: keeps the sr-only heading positioned inside the scrolling main.
    <div className="ts-home relative">
      {/* Hero: download first */}
      <section className="px-4 pt-14 pb-12 text-center sm:pt-20">
        <h1>
          <img src={link('/banner.svg')} alt="TSPE" className="mx-auto h-auto w-full max-w-md sm:max-w-lg" />
        </h1>
        <p className="mt-2 text-sm font-medium tracking-wide text-(--rdx-highlighting) uppercase">
          Truck Simulator Plugin Extender
        </p>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground sm:text-xl">
          The layer that TSPE plugins run on, for American Truck Simulator and Euro Truck Simulator 2.
        </p>
        <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
          On its own it changes nothing in the game. Install it when a plugin asks for it.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <DownloadButton href={link(DOWNLOAD_PATH)} variant="primary">
            Download TSPE
          </DownloadButton>
          <DownloadButton href={link(SDK_PATH)} variant="accent">
            Download the SDK
          </DownloadButton>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          {DOWNLOAD_OPEN ? `Version ${TSPE_VERSION}` : 'The downloads open with TSPE 1.0'} · Windows, 64-bit ·
          DirectX 11 · Free
        </p>
        <p className="mt-4 text-sm">
          <a href={INSTALL} className="font-medium text-(--rdx-highlighting) hover:underline">
            Installation guide →
          </a>
        </p>
      </section>

      {/* Who it is for */}
      <section aria-labelledby="audience" className="px-4 py-10">
        <h2 id="audience" className="sr-only">
          Who TSPE is for
        </h2>
        <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
          <Audience
            icon={ICONS.player}
            title="Playing with TSPE plugins"
            text="Install TSPE once, then each plugin as its page says. TSPE never changes your game files, saves or profiles."
            links={[
              ['Install TSPE', INSTALL],
              ['The console and the log', link('/docs/players/console-and-log')],
              ['Uninstall', link('/docs/players/uninstall')],
            ]}
          />
          <Audience
            icon={ICONS.code}
            title="Making TSPE plugins"
            text="A plugin is a 64-bit DLL. The SDK has the headers, two example plugins and the build files, under the MIT license."
            links={[
              ['Your first plugin', link('/docs/plugin-authors/first-plugin')],
              ['A plugin with a window', link('/docs/plugin-authors/plugin-with-ui')],
              ['API reference', link('/docs/api-reference/entry-points')],
            ]}
          />
        </div>
      </section>

      {/* Install in three steps */}
      <section aria-labelledby="steps" className="px-4 py-12">
        <h2 id="steps" className="text-center text-2xl font-semibold sm:text-3xl">
          Installed in three steps.
        </h2>
        <ol className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="rounded-xl border bg-card p-5 sm:p-6">
              <span className="ts-on-accent grid size-9 place-items-center rounded-full bg-(--rdx-highlighting) text-sm font-bold">
                {i + 1}
              </span>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="ts-step-text mt-1 text-sm text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-center text-sm">
          <a href={INSTALL} className="font-medium text-(--rdx-highlighting) hover:underline">
            Full installation guide →
          </a>
        </p>
      </section>

      {/* What plugins get */}
      <section aria-labelledby="features" className="px-4 py-12">
        <h2 id="features" className="text-center text-2xl font-semibold sm:text-3xl">
          What TSPE gives every plugin.
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
          Plugins never change the game themselves: they ask TSPE, and TSPE removes everything a plugin asked for when it
          unloads. That is what keeps one plugin from breaking another.
        </p>
        <div className="mx-auto mt-10 grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(([icon, title, text]) => (
            <article key={title} className="flex gap-3 rounded-xl border bg-card p-5 sm:p-6">
              {icon}
              <div className="min-w-0">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="mt-8 border-t px-4 py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium">TSPE</p>
            <p className="max-w-md text-xs text-muted-foreground">
              Unofficial community project, not affiliated with, endorsed by or supported by SCS Software. Euro Truck
              Simulator 2, American Truck Simulator and SCS Software are trademarks of their respective owners.
            </p>
          </div>
          <nav aria-label="Footer" className="flex items-center gap-5 text-sm">
            <a href={DOCS} className="hover:text-(--rdx-highlighting)">
              Docs
            </a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
