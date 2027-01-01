import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  BookOpenCheck,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  ChevronDown,
  Compass,
  Dumbbell,
  LayoutDashboard,
  Menu,
  MessageCircle,
  ScanSearch,
  Settings2,
  UserRound,
  Waypoints,
  X,
} from "lucide-react";
import { toast } from "sonner";

const navigation = [
  { title: "Overview", to: "/", icon: LayoutDashboard },
  { title: "My Profile", to: "/profile", icon: UserRound },
  { title: "Skill Analysis", to: "/skill-analysis", icon: ScanSearch },
  { title: "Learning Roadmap", to: "/roadmap", icon: Waypoints },
  { title: "Learning Hub", to: "/learning-hub", icon: Compass },
  { title: "Practice Lab", to: "/practice-lab", icon: Dumbbell },
  { title: "Career Hub", to: "/career-hub", icon: BriefcaseBusiness },
  { title: "Progress Reports", to: "/progress-reports", icon: ChartNoAxesCombined },
  { title: "AI Assistant", to: "/ai-assistant", icon: MessageCircle },
  { title: "Settings", to: "/settings", icon: Settings2 },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (router) => router.location.pathname });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const currentPage = navigation.find((item) => item.to === pathname)?.title ?? "Overview";

  return (
    <div className="app-frame">
      <button
        aria-label="Close navigation"
        className={`sidebar-mobile-backdrop ${mobileOpen ? "is-open" : ""}`}
        onClick={() => setMobileOpen(false)}
        tabIndex={mobileOpen ? 0 : -1}
      />
      <aside className={`app-sidebar ${mobileOpen ? "mobile-open" : ""}`} aria-label="Main navigation">
        <div className="flex items-center justify-between px-2">
          <Link to="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
            <BrandMark />
            <span className="text-[19px] font-bold tracking-[-0.06em] text-foreground">EduPath</span>
          </Link>
          <button
            className="rounded-lg p-2 text-muted-foreground hover:bg-muted md:hidden"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mx-2 mt-7 mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          <span>Learning space</span>
          <span className="h-px flex-1 bg-border" />
        </div>
        <nav className="flex flex-col gap-1" aria-label="EduPath sections">
          {navigation.map((item) => {
            const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`nav-link ${active ? "nav-link-active" : ""}`}
              >
                <Icon className="h-[17px] w-[17px] shrink-0" strokeWidth={active ? 2.2 : 1.8} />
                <span>{item.title}</span>
                {item.title === "AI Assistant" && (
                  <span className="ml-auto rounded-full bg-primary/10 px-1.5 py-0.5 text-[9px] font-bold text-primary">PREVIEW</span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto px-1 pt-6">
          <div className="rounded-[16px] border border-primary/10 bg-brand-soft p-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-card text-primary shadow-sm">
              <BookOpenCheck className="h-4 w-4" />
            </div>
            <p className="mt-3 text-[12px] font-semibold text-foreground">Small steps add up.</p>
            <p className="mt-1 text-[11px] leading-[1.55] text-muted-foreground">A little progress today is still progress.</p>
            <Link to="/roadmap" className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
              View your roadmap <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="mt-4 flex items-center justify-between px-2 text-[10px] text-muted-foreground">
            <span>EduPath preview</span>
            <span className="inline-flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-success" /> Demo data</span>
          </div>
        </div>
      </aside>

      <div className="app-main">
        <header className="app-topbar">
          <div className="flex min-w-0 items-center gap-3">
            <button
              className="-ml-2 rounded-lg p-2 text-muted-foreground hover:bg-muted md:hidden"
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">My learning space</p>
              <h1 className="mt-0.5 truncate text-[15px] font-semibold tracking-[-0.025em] text-foreground">{currentPage}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <span className="hidden items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1.5 text-[10px] font-medium text-muted-foreground sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-warning" />
              Preview workspace
            </span>
            <button
              aria-label="Notifications"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition hover:bg-muted hover:text-foreground"
              onClick={() => toast("You're all caught up", { description: "New learning reminders will appear here." })}
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-[7px] top-[7px] h-1.5 w-1.5 rounded-full bg-primary ring-2 ring-card" />
            </button>
            <div className="relative">
              <button
                className="flex items-center gap-2 rounded-full p-1 pr-1.5 transition hover:bg-muted"
                aria-label="Open learner menu"
                aria-expanded={profileOpen}
                onClick={() => setProfileOpen((open) => !open)}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-[11px] font-bold text-secondary-foreground">JM</span>
                <span className="hidden text-left sm:block">
                  <span className="block text-[11px] font-semibold text-foreground">Jordan Miller</span>
                  <span className="block text-[10px] text-muted-foreground">Learner</span>
                </span>
                <ChevronDown className="hidden h-3.5 w-3.5 text-muted-foreground sm:block" />
              </button>
              {profileOpen && (
                <div className="absolute right-0 top-[calc(100%+8px)] z-40 w-48 rounded-xl border border-border bg-popover p-1.5 shadow-lg">
                  <Link to="/profile" onClick={() => setProfileOpen(false)} className="block rounded-lg px-3 py-2 text-xs font-medium text-foreground hover:bg-accent">Edit my profile</Link>
                  <Link to="/settings" onClick={() => setProfileOpen(false)} className="block rounded-lg px-3 py-2 text-xs font-medium text-foreground hover:bg-accent">Preferences</Link>
                  <div className="my-1 border-t border-border" />
                  <p className="px-3 py-1.5 text-[10px] text-muted-foreground">Sample learner account</p>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="page-wrap">
          <div className="route-content">{children}</div>
        </main>
      </div>
    </div>
  );
}

function BrandMark() {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-primary text-primary-foreground shadow-sm" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" className="h-[21px] w-[21px]">
        <path d="M5.2 6.4c2.8-.9 5.2-.3 6.8 1.5v10.2c-1.8-1.6-4.1-2.1-6.8-1.3V6.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M18.8 6.4c-2.8-.9-5.2-.3-6.8 1.5v10.2c1.8-1.6 4.1-2.1 6.8-1.3V6.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="m9 12.2 1.7 1.7 4.1-4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}