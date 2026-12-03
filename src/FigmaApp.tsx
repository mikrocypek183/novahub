import { ChangeEvent, ReactNode, useMemo, useRef, useState } from "react"

type IconName = "archive" | "chevron" | "clock" | "cloud" | "download" | "file" | "folder" | "github" | "grid" | "hardDrive" | "image" | "info" | "list" | "moon" | "more" | "plus" | "search" | "settings" | "shield" | "star" | "sun" | "trash" | "upload" | "users" | "x"

const iconPaths: Record<IconName, ReactNode> = {
  archive: (
    <>
      <path d="M4 7h16v13H4z" />
      <path d="M3 3h18v4H3zM10 11h4" />
    </>
  ),
  chevron: <path d="m9 18 6-6-6-6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  cloud: (
    <path d="M17.5 19H7a5 5 0 0 1-.7-9.95A7 7 0 0 1 19.8 11 4 4 0 0 1 17.5 19Z" />
  ),
  download: (
    <>
      <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
      <path d="M4 19h16" />
    </>
  ),
  file: (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v5h5" />
    </>
  ),
  folder: <path d="M3 6h7l2 2h9v11H3z" />,
  github: (
    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.82c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  hardDrive: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 15h.01M11 15h6" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="m21 15-5-5L5 21" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5m0-8h.01" />
    </>
  ),
  list: (
    <>
      <path d="M9 6h12M9 12h12M9 18h12" />
      <path d="M4 6h.01M4 12h.01M4 18h.01" />
    </>
  ),
  moon: <path d="M20 15.2A8.5 8.5 0 0 1 8.8 4a8.5 8.5 0 1 0 11.2 11.2Z" />,
  more: (
    <>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21h-4v-.1A1.7 1.7 0 0 0 8.6 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3v-4h.1A1.7 1.7 0 0 0 4.6 8.6a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3h4v.1A1.7 1.7 0 0 0 15.4 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.14.38.36.72.66 1 .3.29.7.43 1.1.4H21v4h-.1a1.7 1.7 0 0 0-1.5.6Z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4 6v5c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  star: (
    <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z" />
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16M9 7V4h6v3m3 0-1 14H7L6 7" />
      <path d="M10 11v6m4-6v6" />
    </>
  ),
  upload: (
    <>
      <path d="M12 16V4m0 0-4 4m4-4 4 4" />
      <path d="M4 16v4h16v-4" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2" />
      <path d="M16 5a3 3 0 0 1 0 6m2 2a4 4 0 0 1 3 4v2" />
    </>
  ),
  x: <path d="m6 6 12 12M18 6 6 18" />,
}

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  )
}

type DriveItem = {
  id: number
  name: string
  type: "folder" | "image" | "archive" | "file"
  size: string
  modified: string
  parts?: number
  localFile?: File
  color?: string
}

const initialItems: DriveItem[] = [
  {
    id: 1,
    name: "Projekty",
    type: "folder",
    size: "12 elementów",
    modified: "Dzisiaj, 10:42",
    color: "blue",
  },
  {
    id: 2,
    name: "Zdjęcia",
    type: "folder",
    size: "248 elementów",
    modified: "Wczoraj, 18:14",
    color: "violet",
  },
  {
    id: 3,
    name: "Dokumenty",
    type: "folder",
    size: "36 elementów",
    modified: "12 cze 2025",
    color: "cyan",
  },
  {
    id: 4,
    name: "Brand_assets.zip",
    type: "archive",
    size: "142 MB",
    modified: "Dzisiaj, 09:18",
    parts: 6,
    color: "orange",
  },
  {
    id: 5,
    name: "Prezentacja_Q3.pdf",
    type: "file",
    size: "8,4 MB",
    modified: "Wczoraj, 16:31",
    color: "red",
  },
  {
    id: 6,
    name: "moodboard.png",
    type: "image",
    size: "12,8 MB",
    modified: "10 cze 2025",
    color: "pink",
  },
  {
    id: 7,
    name: "Nagranie_demo.mp4",
    type: "file",
    size: "286 MB",
    modified: "8 cze 2025",
    parts: 12,
    color: "indigo",
  },
  {
    id: 8,
    name: "research-notes.md",
    type: "file",
    size: "24 KB",
    modified: "7 cze 2025",
    color: "slate",
  },
]

const LIMIT = 24 * 1024 * 1024

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / 1024 / 1024).toFixed(1).replace(".", ",")} MB`
}

export default function App() {
  const [items, setItems] = useState(initialItems)
  const [activeNav, setActiveNav] = useState("Mój dysk")
  const [query, setQuery] = useState("")
  const [view, setView] = useState<"grid" | "list">("grid")
  const [selected, setSelected] = useState<number | null>(null)
  const [uploading, setUploading] = useState<{
    name: string
    progress: number
    parts: number
  } | null>(null)
  const [toast, setToast] = useState("")
  const [showInfo, setShowInfo] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [theme, setTheme] = useState<"light" | "dark">(
    () => localStorage.getItem("udrive-theme") as "light" | "dark" || "light",
  )
  const inputRef = useRef<HTMLInputElement>(null)

  const filtered = useMemo(
    () =>
      items.filter((item) =>
        item.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [items, query],
  )

  const flash = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(""), 2800)
  }

  const changeTheme = (nextTheme: "light" | "dark") => {
    setTheme(nextTheme)
    localStorage.setItem("udrive-theme", nextTheme)
  }

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    const parts = Math.max(1, Math.ceil(file.size / LIMIT))
    setUploading({ name: file.name, progress: 8, parts })
    let progress = 8
    const timer = window.setInterval(() => {
      progress = Math.min(100, progress + 13)
      setUploading({ name: file.name, progress, parts })
      if (progress >= 100) {
        window.clearInterval(timer)
        const extension = file.name.split(".").pop()?.toLowerCase()
        const type: DriveItem["type"] = ["png", "jpg", "jpeg", "webp"].includes(
          extension || "",
        )
          ? "image"
          : ["zip", "rar", "7z"].includes(extension || "")
            ? "archive"
            : "file"
        setItems((current) => [
          {
            id: Date.now(),
            name: file.name,
            type,
            size: formatSize(file.size),
            modified: "Przed chwilą",
            parts: parts > 1 ? parts : undefined,
            localFile: file,
            color:
              type === "image"
                ? "pink"
                : type === "archive"
                  ? "orange"
                  : "blue",
          },
          ...current,
        ])
        setUploading(null)
        flash(
          parts > 1
            ? `Plik podzielono na ${parts} części i zsynchronizowano`
            : "Plik zsynchronizowano z repozytorium",
        )
      }
    }, 170)
    event.target.value = ""
  }

  const downloadItem = (item: DriveItem) => {
    if (item.type === "folder") {
      flash(`Otwieranie folderu „${item.name}”`)
      return
    }
    if (item.localFile) {
      const url = URL.createObjectURL(item.localFile)
      const anchor = document.createElement("a")
      anchor.href = url
      anchor.download = item.name
      anchor.click()
      URL.revokeObjectURL(url)
      flash("Scalono części i rozpoczęto pobieranie")
    } else {
      flash("Plik demonstracyjny — podłącz repozytorium, aby go pobrać")
    }
  }

  const navItems: { label: string; icon: IconName }[] = [
    { label: "Mój dysk", icon: "hardDrive" },
    { label: "Ostatnie", icon: "clock" },
    { label: "Udostępnione", icon: "users" },
    { label: "Oznaczone", icon: "star" },
    { label: "Kosz", icon: "trash" },
  ]

  return (
    <main className={`app-shell theme-${theme}`}>
      <section className="window">
        <header className="topbar">
          <div className="brand">
            <div className="brand-mark">
              <Icon name="cloud" size={22} />
            </div>
            <span>Udrive</span>
            <span className="beta">BETA</span>
          </div>
          <div className="search-wrap">
            <Icon name="search" size={17} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Szukaj na dysku..."
              aria-label="Szukaj plików"
            />
            <kbd>⌘ K</kbd>
          </div>
          <div className="top-actions">
            <button
              className="icon-button"
              onClick={() => setShowInfo(true)}
              aria-label="Informacje"
            >
              <Icon name="info" />
            </button>
            <button
              className="icon-button"
              onClick={() => setShowSettings(true)}
              aria-label="Ustawienia"
            >
              <Icon name="settings" />
            </button>
            <div className="avatar">
              AK
              <span className="online" />
            </div>
          </div>
        </header>

        <div className="app-body">
          <aside className="sidebar">
            <button
              className="upload-button"
              onClick={() => inputRef.current?.click()}
            >
              <Icon name="plus" size={19} /> Nowy plik
            </button>
            <input ref={inputRef} type="file" hidden onChange={handleUpload} />

            <nav>
              {navItems.map((nav) => (
                <button
                  key={nav.label}
                  className={
                    activeNav === nav.label ? "nav-item active" : "nav-item"
                  }
                  onClick={() => {
                    setActiveNav(nav.label)
                    flash(`Widok: ${nav.label}`)
                  }}
                >
                  <Icon name={nav.icon} />
                  <span>{nav.label}</span>
                  {nav.label === "Udostępnione" && (
                    <span className="count">3</span>
                  )}
                </button>
              ))}
            </nav>

            <div className="sidebar-spacer" />
            <div className="github-card">
              <Icon name="github" size={20} />
              <div>
                <strong>Połączono z GitHub</strong>
                <span>acme/udrive-storage</span>
              </div>
              <span className="status-dot" />
            </div>
          </aside>

          <section className="content">
            <div className="content-head">
              <div>
                <div className="breadcrumbs">
                  <span>Udrive</span>
                  <Icon name="chevron" size={13} />
                  <strong>{activeNav}</strong>
                </div>
                <h1>{activeNav}</h1>
                <p>
                  Twoje pliki są bezpiecznie przechowywane w prywatnym
                  repozytorium.
                </p>
              </div>
              <div className="head-actions">
                <button
                  className="secondary-button"
                  onClick={() => inputRef.current?.click()}
                >
                  <Icon name="upload" /> Prześlij
                </button>
                <div className="view-switch">
                  <button
                    className={view === "grid" ? "selected" : ""}
                    onClick={() => setView("grid")}
                    aria-label="Widok kafelków"
                  >
                    <Icon name="grid" size={17} />
                  </button>
                  <button
                    className={view === "list" ? "selected" : ""}
                    onClick={() => setView("list")}
                    aria-label="Widok listy"
                  >
                    <Icon name="list" size={18} />
                  </button>
                </div>
              </div>
            </div>

            <div className="sync-banner">
              <div className="sync-icon">
                <Icon name="shield" size={20} />
              </div>
              <div>
                <strong>Automatyczne dzielenie plików jest aktywne</strong>
                <span>
                  Pliki większe niż 24 MB dzielimy na części i scalamy przy
                  pobieraniu.
                </span>
              </div>
              <button onClick={() => setShowInfo(true)}>Jak to działa?</button>
            </div>

            <div className="section-row">
              <h2>
                Wszystkie pliki <span>{filtered.length}</span>
              </h2>
              <button className="sort-button">
                Ostatnio zmienione <Icon name="chevron" size={13} />
              </button>
            </div>

            {filtered.length ? (
              <div className={view === "grid" ? "file-grid" : "file-list"}>
                {filtered.map((item) => (
                  <article
                    className={`file-card ${
                      selected === item.id ? "card-selected" : ""
                    }`}
                    key={item.id}
                    onClick={() => setSelected(item.id)}
                    onDoubleClick={() => downloadItem(item)}
                  >
                    <div className={`file-visual ${item.color}`}>
                      <Icon
                        name={
                          item.type === "folder"
                            ? "folder"
                            : item.type === "image"
                              ? "image"
                              : item.type === "archive"
                                ? "archive"
                                : "file"
                        }
                        size={view === "grid" ? 36 : 23}
                      />
                      {item.parts && (
                        <span className="parts-badge">{item.parts} części</span>
                      )}
                    </div>
                    <div className="file-meta">
                      <strong title={item.name}>{item.name}</strong>
                      <span>{item.size}</span>
                    </div>
                    <div className="modified">{item.modified}</div>
                    <button
                      className="more-button"
                      onClick={(e) => {
                        e.stopPropagation()
                        downloadItem(item)
                      }}
                      aria-label={`Pobierz ${item.name}`}
                    >
                      <Icon
                        name={item.type === "folder" ? "more" : "download"}
                        size={17}
                      />
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <Icon name="search" size={28} />
                <strong>Brak wyników</strong>
                <span>Spróbuj wpisać inną nazwę pliku.</span>
              </div>
            )}
          </section>
        </div>

        <footer className="statusbar">
          <span>
            <i className="status-dot" /> Zsynchronizowano
          </span>
          <span>Limit części: 24 MB</span>
          <span>
            <Icon name="github" size={14} /> main · ostatni commit 2 min temu
          </span>
        </footer>
      </section>

      {uploading && (
        <div className="upload-panel">
          <div className="upload-state">
            <span className="spinner" />
            <div>
              <strong>{uploading.name}</strong>
              <span>
                {uploading.parts > 1
                  ? `Dzielenie i przesyłanie ${uploading.parts} części...`
                  : "Szyfrowanie i przesyłanie..."}
              </span>
            </div>
            <b>{uploading.progress}%</b>
          </div>
          <div className="upload-progress">
            <span style={{ width: `${uploading.progress}%` }} />
          </div>
        </div>
      )}

      {toast && (
        <div className="toast">
          <Icon name="shield" size={17} />
          {toast}
        </div>
      )}

      {showInfo && (
        <div className="modal-backdrop" onMouseDown={() => setShowInfo(false)}>
          <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowInfo(false)}>
              <Icon name="x" />
            </button>
            <div className="modal-icon">
              <Icon name="archive" size={28} />
            </div>
            <h2>Duże pliki? Żaden problem.</h2>
            <p>
              Udrive dzieli plik w przeglądarce na bezpieczne części do 24 MB.
              Każda część trafia do prywatnego repozytorium, a manifest
              zachowuje ich kolejność.
            </p>
            <div className="steps">
              <div>
                <b>01</b>
                <span>
                  <strong>Podział</strong>Plik jest dzielony lokalnie
                </span>
              </div>
              <div>
                <b>02</b>
                <span>
                  <strong>Synchronizacja</strong>Części trafiają do GitHub
                </span>
              </div>
              <div>
                <b>03</b>
                <span>
                  <strong>Scalanie</strong>Pobierasz oryginalny plik
                </span>
              </div>
            </div>
            <button
              className="modal-primary"
              onClick={() => setShowInfo(false)}
            >
              Rozumiem
            </button>
          </div>
        </div>
      )}

      {showSettings && (
        <div
          className="modal-backdrop"
          onMouseDown={() => setShowSettings(false)}
        >
          <div
            className="modal settings-modal"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setShowSettings(false)}
              aria-label="Zamknij ustawienia"
            >
              <Icon name="x" />
            </button>
            <div className="settings-heading">
              <div className="modal-icon">
                <Icon name="settings" size={27} />
              </div>
              <div>
                <h2>Ustawienia</h2>
                <p>Dostosuj wygląd aplikacji Udrive.</p>
              </div>
            </div>
            <div className="settings-section">
              <div className="settings-label">
                <strong>Motyw aplikacji</strong>
                <span>Wybierz najwygodniejszy wygląd.</span>
              </div>
              <div className="theme-options">
                <button
                  className={
                    theme === "light" ? "theme-option active" : "theme-option"
                  }
                  onClick={() => changeTheme("light")}
                >
                  <span className="theme-preview light-preview">
                    <i />
                    <b />
                    <em />
                  </span>
                  <span className="theme-name">
                    <Icon name="sun" size={16} />
                    Jasny
                  </span>
                  <i className="selection-dot" />
                </button>
                <button
                  className={
                    theme === "dark" ? "theme-option active" : "theme-option"
                  }
                  onClick={() => changeTheme("dark")}
                >
                  <span className="theme-preview dark-preview">
                    <i />
                    <b />
                    <em />
                  </span>
                  <span className="theme-name">
                    <Icon name="moon" size={16} />
                    Ciemny
                  </span>
                  <i className="selection-dot" />
                </button>
              </div>
            </div>
            <button
              className="modal-primary"
              onClick={() => setShowSettings(false)}
            >
              Gotowe
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
