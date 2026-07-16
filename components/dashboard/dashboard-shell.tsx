"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { toast } from "sonner";
import type { Session } from "next-auth";
import {
  LayoutDashboard,
  Calendar,
  CalendarDays,
  Users,
  UserRound,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  ChevronDown,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const NAV_ITEMS = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    exact: true,
  },
  {
    href: "/dashboard/appointments",
    label: "Appointments",
    icon: Calendar,
    badge: "New",
  },
  { href: "/dashboard/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/dashboard/patients", label: "Patients", icon: Users },
  { href: "/dashboard/doctors", label: "Doctors", icon: UserRound },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

function NavLink({
  href,
  label,
  icon: Icon,
  badge,
  exact,
  onClick,
}: {
  href: string;
  label: string;
  icon: React.ElementType;
  badge?: string;
  exact?: boolean;
  onClick?: () => void;
}) {
  const pathname = usePathname();
  const isActive = exact ? pathname === href : pathname.startsWith(href);

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group ${
        isActive
          ? "bg-teal-600 text-white shadow-md shadow-teal-200"
          : "text-gray-600 hover:bg-teal-50 hover:text-teal-700"
      }`}
    >
      <Icon
        className={`w-5 h-5 flex-shrink-0 ${isActive ? "text-white" : "text-gray-400 group-hover:text-teal-600"}`}
      />
      <span className="flex-1">{label}</span>
      {badge && (
        <Badge
          className={`text-xs px-1.5 py-0 ${isActive ? "bg-teal-400 text-white" : "bg-teal-100 text-teal-700"}`}
        >
          {badge}
        </Badge>
      )}
    </Link>
  );
}

function SidebarContent({
  session,
  onNavClick,
}: {
  session: Session;
  onNavClick?: () => void;
}) {
  const router = useRouter();

  async function handleLogout() {
    toast.promise(signOut({ redirect: false }), {
      loading: "Signing out...",
      success: () => {
        router.push("/login");
        return "Signed out successfully";
      },
      error: "Failed to sign out",
    });
  }

  const userInitials =
    session.user?.name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) ?? "U";

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-4 pb-2">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-teal-600 rounded-xl flex items-center justify-center shadow-md">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
          <div>
            <p className="font-bold text-gray-900 text-sm leading-none">
              ClinicRemind
            </p>
            <p className="text-xs text-gray-400 mt-0.5 truncate max-w-[120px]">
              {session.user?.clinicName ?? "My Clinic"}
            </p>
          </div>
        </div>
      </div>

      <Separator className="my-3" />

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.href} {...item} onClick={onNavClick} />
        ))}
      </nav>

      <Separator className="my-3" />

      {/* User Profile + Logout */}
      <div className="p-3 space-y-2">
        <div className="flex items-center gap-3 px-2 py-1.5 rounded-xl bg-gray-50">
          <Avatar className="w-8 h-8">
            <AvatarImage src={session.user?.image ?? undefined} />
            <AvatarFallback className="bg-teal-100 text-teal-700 text-xs font-bold">
              {userInitials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-gray-800 truncate">
              {session.user?.name ?? "User"}
            </p>
            <p className="text-xs text-gray-400 truncate">
              {session.user?.email}
            </p>
          </div>
        </div>

        <Button
          variant="ghost"
          className="w-full justify-start gap-3 h-9 text-red-500 hover:bg-red-50 hover:text-red-600 px-3"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm font-medium">Sign Out</span>
        </Button>
      </div>
    </div>
  );
}

function PageTitle() {
  const pathname = usePathname();
  const titles: Record<string, string> = {
    "/dashboard": "Dashboard",
    "/dashboard/appointments": "Appointments",
    "/dashboard/calendar": "Calendar",
    "/dashboard/patients": "Patients",
    "/dashboard/doctors": "Doctors",
    "/dashboard/settings": "Settings",
  };
  const title = titles[pathname] ?? "Dashboard";
  return (
    <h1 className="text-base sm:text-lg font-bold text-gray-800 truncate">
      {title}
    </h1>
  );
}

export function DashboardShell({
  children,
  session,
}: {
  children: React.ReactNode;
  session: Session;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const userInitials =
    session.user?.name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) ?? "U";

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-60 lg:w-64 bg-white border-r border-gray-100 shadow-sm flex-shrink-0">
        <SidebarContent session={session} />
      </aside>

      {/* Mobile Sidebar (Sheet) */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-64 p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation Menu</SheetTitle>
          </SheetHeader>
          <SidebarContent
            session={session}
            onNavClick={() => setMobileOpen(false)}
          />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3 shadow-sm flex-shrink-0">
          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Open menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>

          <div className="flex-1 min-w-0">
            <PageTitle />
          </div>

          <div className="flex items-center gap-2">
            {/* Notifications */}
            <button
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors relative"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-teal-500 rounded-full" />
            </button>

            {/* User Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger
                className="flex items-center gap-2 h-9 px-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Avatar className="w-7 h-7">
                  <AvatarImage src={session.user?.image ?? undefined} />
                  <AvatarFallback className="bg-teal-100 text-teal-700 text-xs font-bold">
                    {userInitials}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden sm:block text-sm font-medium text-gray-700 max-w-[100px] truncate">
                  {session.user?.name?.split(" ")[0] ?? "User"}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-0.5">
                    <p className="text-sm font-semibold text-gray-800">
                      {session.user?.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {session.user?.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Link
                    href="/dashboard/settings"
                    className="flex items-center w-full"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="text-red-500"
                  onClick={() => signOut({ redirectTo: "/login" })}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
