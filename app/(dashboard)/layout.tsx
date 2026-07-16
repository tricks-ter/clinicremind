import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarCheck,
  LayoutDashboard,
  Calendar,
  Users,
  MessageSquare,
  Settings,
  Bell,
  LogOut,
  ChevronDown,
  Menu,
} from "lucide-react";

export const metadata: Metadata = {
  title: {
    default: "Dashboard",
    template: "%s | ClinicRemind",
  },
};

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
  badge?: number;
}

const navItems: NavItem[] = [
  {
    href: "/dashboard",
    label: "Overview",
    icon: LayoutDashboard,
  },
  {
    href: "/dashboard/appointments",
    label: "Appointments",
    icon: Calendar,
    badge: 12,
  },
  {
    href: "/dashboard/patients",
    label: "Patients",
    icon: Users,
  },
  {
    href: "/dashboard/messages",
    label: "Messages",
    icon: MessageSquare,
    badge: 3,
  },
  {
    href: "/dashboard/reminders",
    label: "Reminders",
    icon: Bell,
  },
];

const bottomNavItems: NavItem[] = [
  {
    href: "/dashboard/settings",
    label: "Settings",
    icon: Settings,
  },
];
// Note: navItems reference /dashboard/* which maps to app/(dashboard)/dashboard/*

function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-sidebar">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600">
          <CalendarCheck className="h-5 w-5 text-white" />
        </div>
        <span className="text-lg font-bold text-sidebar-foreground">
          ClinicRemind
        </span>
      </div>

      {/* Clinic selector */}
      <div className="border-b border-sidebar-border px-4 py-3">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-sidebar-accent">
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary-600/20 text-xs font-bold text-primary-400">
            GC
          </div>
          <div className="min-w-0 flex-1 text-left">
            <div className="truncate font-medium text-sidebar-foreground">
              Greenfield Clinic
            </div>
            <div className="truncate text-xs text-sidebar-foreground/50">
              Free trial · 12 days left
            </div>
          </div>
          <ChevronDown className="h-4 w-4 flex-shrink-0 text-sidebar-foreground/50" />
        </button>
      </div>

      {/* Main nav */}
      <nav className="flex-1 overflow-y-auto px-4 py-4 scrollbar-thin">
        <div className="mb-1 px-3 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/40">
          Main menu
        </div>
        <ul className="mt-2 space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 transition-all hover:bg-sidebar-accent hover:text-sidebar-foreground"
                >
                  <Icon className="h-4.5 w-4.5 flex-shrink-0 transition-colors group-hover:text-primary-400" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge != null && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-600/20 px-1.5 text-xs font-semibold text-primary-400">
                      {item.badge}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom nav */}
      <div className="border-t border-sidebar-border px-4 py-4">
        <ul className="space-y-0.5">
          {bottomNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 transition-all hover:bg-sidebar-accent hover:text-sidebar-foreground"
                >
                  <Icon className="h-4 w-4 flex-shrink-0" />
                  <span className="flex-1">{item.label}</span>
                </Link>
              </li>
            );
          })}

          <li>
            <button className="group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 transition-all hover:bg-destructive/10 hover:text-red-400">
              <LogOut className="h-4 w-4 flex-shrink-0" />
              <span>Sign out</span>
            </button>
          </li>
        </ul>

        {/* User avatar */}
        <div className="mt-4 flex items-center gap-3 rounded-lg bg-sidebar-accent px-3 py-2.5">
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary-600 text-xs font-bold text-white">
            JS
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium text-sidebar-foreground">
              Jane Smith
            </div>
            <div className="truncate text-xs text-sidebar-foreground/50">
              jane@clinic.com
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

function TopBar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Mobile menu button */}
      <button className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground lg:hidden">
        <Menu className="h-5 w-5" />
        <span className="sr-only">Open menu</span>
      </button>

      {/* Search */}
      <div className="flex-1">
        <div className="relative max-w-sm">
          <input
            type="search"
            placeholder="Search patients, appointments…"
            className="w-full rounded-lg border border-input bg-muted/50 px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary-500 focus:bg-background focus:outline-none focus:ring-2 focus:ring-primary-500/20"
          />
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        <button className="relative rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-primary-600" />
          <span className="sr-only">Notifications</span>
        </button>

        <button className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-600 text-xs font-bold text-white transition-opacity hover:opacity-90">
          JS
        </button>
      </div>
    </header>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-muted/30">
      {/* Sidebar — hidden on mobile, visible on lg+ */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main content area */}
      <div className="flex flex-1 flex-col lg:pl-64">
        <TopBar />

        <main className="flex-1 p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
