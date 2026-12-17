"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ComponentType } from "react";
import { components } from "@/config/components";
import {
  CloseIcon,
  CollapseIcon,
  ExpandIcon,
  HomeIcon,
  MenuIcon,
  type IconProps,
} from "@/components/icons";
import { cn } from "@/lib/cn";

const DESKTOP_QUERY = "(min-width: 768px)";

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const mql = window.matchMedia(DESKTOP_QUERY);
    const onViewportChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    mql.addEventListener("change", onViewportChange);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      mql.removeEventListener("change", onViewportChange);
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-zinc-800 bg-zinc-950/90 px-4 backdrop-blur md:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation"
          aria-expanded={mobileOpen}
          aria-controls="app-sidebar"
          className="rounded-md p-2 text-zinc-300 hover:bg-zinc-800 hover:text-white focus-visible:outline-2 focus-visible:outline-indigo-500"
        >
          <MenuIcon />
        </button>
        <span className="font-semibold tracking-tight">Machine Coding</span>
      </header>

      <div
        aria-hidden="true"
        onClick={closeMobile}
        className={cn(
          "fixed inset-0 z-40 bg-black/60 transition-opacity duration-200 md:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <aside
        id="app-sidebar"
        aria-label="Components"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-zinc-800 bg-zinc-900",
          "transition-[transform,width,visibility] duration-200 ease-out",
          mobileOpen ? "translate-x-0" : "invisible -translate-x-full",
          "md:visible md:sticky md:top-0 md:h-dvh md:translate-x-0",
          collapsed ? "md:w-16" : "md:w-64",
        )}
      >
        <div
          className={cn(
            "flex h-14 shrink-0 items-center border-b border-zinc-800 px-3",
            collapsed ? "justify-between md:justify-center" : "justify-between",
          )}
        >
          <Link
            href="/"
            onClick={closeMobile}
            className={cn(
              "truncate px-1 font-semibold tracking-tight text-white",
              collapsed && "md:hidden",
            )}
          >
            Machine Coding
          </Link>

          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden rounded-md p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white focus-visible:outline-2 focus-visible:outline-indigo-500 md:inline-flex"
          >
            {collapsed ? <ExpandIcon /> : <CollapseIcon />}
          </button>

          <button
            type="button"
            onClick={closeMobile}
            aria-label="Close navigation"
            className="rounded-md p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white focus-visible:outline-2 focus-visible:outline-indigo-500 md:hidden"
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto overflow-x-hidden p-2">
          <ul className="space-y-1">
            <NavItem
              href="/"
              label="Overview"
              icon={HomeIcon}
              active={pathname === "/"}
              collapsed={collapsed}
              onNavigate={closeMobile}
            />
          </ul>

          <p
            className={cn(
              "mt-6 mb-2 px-3 text-xs font-medium uppercase tracking-wider text-zinc-500",
              collapsed && "md:hidden",
            )}
          >
            Components
          </p>
          {collapsed && <hr className="my-3 hidden border-zinc-800 md:block" />}

          <ul className="space-y-1">
            {components.map((item) => (
              <NavItem
                key={item.href}
                href={item.href}
                label={item.name}
                icon={item.icon}
                active={
                  pathname === item.href || pathname.startsWith(`${item.href}/`)
                }
                collapsed={collapsed}
                onNavigate={closeMobile}
              />
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}

type NavItemProps = {
  href: string;
  label: string;
  icon: ComponentType<IconProps>;
  active: boolean;
  collapsed: boolean;
  onNavigate: () => void;
};

function NavItem({
  href,
  label,
  icon: Icon,
  active,
  collapsed,
  onNavigate,
}: NavItemProps) {
  return (
    <li>
      <Link
        href={href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        title={collapsed ? label : undefined}
        className={cn(
          "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
          "focus-visible:outline-2 focus-visible:outline-indigo-500",
          collapsed && "md:justify-center md:px-0",
          active
            ? "bg-indigo-500/15 text-indigo-300"
            : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100",
        )}
      >
        <Icon className="shrink-0" />
        <span className={cn("truncate", collapsed && "md:sr-only")}>
          {label}
        </span>
      </Link>
    </li>
  );
}
