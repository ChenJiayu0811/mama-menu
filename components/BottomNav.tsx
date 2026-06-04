"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LibraryBig, Shuffle, ClipboardList } from "lucide-react";

const navItems = [
  { href: "/", label: "首页", icon: Home },
  { href: "/dishes", label: "菜品", icon: LibraryBig },
  { href: "/random", label: "随机", icon: Shuffle },
  { href: "/log", label: "记录", icon: ClipboardList },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--neutral-200)] bg-white/95 backdrop-blur-xl safe-bottom">
      <div className="mx-auto grid h-[64px] max-w-lg grid-cols-4">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link key={href} href={href} className="relative flex flex-col items-center justify-center gap-1">
              {active && <span className="absolute top-0 h-[3px] w-8 rounded-b bg-[var(--brand-500)]" />}
              <Icon size={20} strokeWidth={active ? 2.6 : 2} className={active ? "text-[var(--brand-500)]" : "text-[var(--neutral-400)]"} />
              <span className={`text-[10px] font-bold ${active ? "text-[var(--neutral-900)]" : "text-[var(--neutral-400)]"}`}>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
